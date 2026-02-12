import { promises as fs } from 'fs';
import path from 'path';
import { User, Product, Category, Order, SiteConfig, TopupTransaction } from './types';

// Storage directory path
const STORAGE_DIR = path.join(process.cwd(), 'storage');

// File paths
const FILES = {
  users: path.join(STORAGE_DIR, 'users.json'),
  products: path.join(STORAGE_DIR, 'products.json'),
  categories: path.join(STORAGE_DIR, 'categories.json'),
  orders: path.join(STORAGE_DIR, 'orders.json'),
  config: path.join(STORAGE_DIR, 'config.json'),
  topup_transactions: path.join(STORAGE_DIR, 'topup_transactions.json'),
};

// Default data
const DEFAULT_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    credit: 9999,
  },
  {
    id: '2',
    username: 'user',
    password: 'user123',
    role: 'user',
    credit: 100,
  },
];

const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Game Codes', image_url: '/images/category-games.png' },
  { id: '2', name: 'Gift Cards', image_url: '/images/category-gifts.png' },
  { id: '3', name: 'Subscriptions', image_url: '/images/category-subs.png' },
  { id: '4', name: 'Top-Up', image_url: '/images/category-topup.png' },
];

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Steam Wallet $10',
    price: 10,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=Steam+$10',
    category_id: '2',
    stock_content: ['STEAM-CODE-001', 'STEAM-CODE-002', 'STEAM-CODE-003'],
  },
  {
    id: '2',
    name: 'Netflix Premium 1 Month',
    price: 15,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=Netflix',
    category_id: '3',
    stock_content: ['NETFLIX-001', 'NETFLIX-002'],
  },
  {
    id: '3',
    name: 'Spotify Premium 1 Month',
    price: 12,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=Spotify',
    category_id: '3',
    stock_content: ['SPOTIFY-001', 'SPOTIFY-002', 'SPOTIFY-003', 'SPOTIFY-004'],
  },
  {
    id: '4',
    name: 'Discord Nitro 1 Month',
    price: 10,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=Discord+Nitro',
    category_id: '3',
    stock_content: ['NITRO-001'],
  },
  {
    id: '5',
    name: 'Mobile Legends Diamonds 100',
    price: 5,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=ML+Diamonds',
    category_id: '4',
    stock_content: ['ML-DIA-001', 'ML-DIA-002', 'ML-DIA-003'],
  },
  {
    id: '6',
    name: 'PUBG Mobile UC 600',
    price: 10,
    image_url: 'https://placehold.co/300x200/7c3aed/white?text=PUBG+UC',
    category_id: '4',
    stock_content: ['PUBG-UC-001', 'PUBG-UC-002'],
  },
];

const DEFAULT_ORDERS: Order[] = [];

const DEFAULT_TOPUP_TRANSACTIONS: TopupTransaction[] = [];

const DEFAULT_CONFIG: SiteConfig = {
  siteName: 'XDNZ Store',
  banners: [
    {
      id: '1',
      image_url: 'https://placehold.co/1200x400/7c3aed/white?text=Welcome+to+XDNZ+Store',
      title: 'Welcome to XDNZ Store',
      subtitle: 'Your one-stop shop for digital goods',
    },
    {
      id: '2',
      image_url: 'https://placehold.co/1200x400/8b5cf6/white?text=Hot+Deals+This+Week',
      title: 'Hot Deals This Week',
      subtitle: 'Up to 50% off on selected items',
    },
    {
      id: '3',
      image_url: 'https://placehold.co/1200x400/a855f7/white?text=New+Arrivals',
      title: 'New Arrivals',
      subtitle: 'Check out our latest products',
    },
  ],
  payment: {
    slip2go: {
      enabled: true,
      secretKey: 'M6hNgodeWm2PhDhVVRTv5gPelaw42b8k5MjtUrka5mI=',
      bankName: 'ธนาคารกสิกรไทย',
      accountName: 'XDNZ Store',
      accountNumber: 'xxx-x-xxxxx-x',
      accountType: '01004',
      qrCodeUrl: '',
    },
    truemoney: {
      enabled: true,
      phoneNumber: '08xxxxxxxx',
    },
  },
  branding: {
    siteTitle: 'XDNZ Store - Digital Goods Shop',
    logoUrl: '',
    themeColor: '#7c3aed',
    accentColor: '#a855f7',
  },
  social: {
    discordUrl: '',
    facebookUrl: '',
    facebookPageId: '',
    facebookWidgetEnabled: false,
  },
  contact: {
    email: 'admin@xdnz.store',
    line: '@xdnzstore',
    phone: '',
  },
};

// Ensure storage directory exists
async function ensureStorageDir(): Promise<void> {
  try {
    await fs.access(STORAGE_DIR);
  } catch {
    await fs.mkdir(STORAGE_DIR, { recursive: true });
  }
}

// Read JSON file
export async function readJSON<T>(filename: keyof typeof FILES): Promise<T> {
  await ensureStorageDir();
  const filePath = FILES[filename];
  
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch {
    // File doesn't exist, create with defaults
    await initializeFile(filename);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T;
  }
}

// Write JSON file
export async function writeJSON<T>(filename: keyof typeof FILES, data: T): Promise<void> {
  await ensureStorageDir();
  const filePath = FILES[filename];
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Initialize a single file with default data
async function initializeFile(filename: keyof typeof FILES): Promise<void> {
  const filePath = FILES[filename];
  
  let defaultData: unknown;
  switch (filename) {
    case 'users':
      defaultData = DEFAULT_USERS;
      break;
    case 'products':
      defaultData = DEFAULT_PRODUCTS;
      break;
    case 'categories':
      defaultData = DEFAULT_CATEGORIES;
      break;
    case 'orders':
      defaultData = DEFAULT_ORDERS;
      break;
    case 'config':
      defaultData = DEFAULT_CONFIG;
      break;
    case 'topup_transactions':
      defaultData = DEFAULT_TOPUP_TRANSACTIONS;
      break;
  }
  
  await fs.writeFile(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
}

// Initialize all storage files
export async function initializeStorage(): Promise<void> {
  await ensureStorageDir();
  
  for (const filename of Object.keys(FILES) as (keyof typeof FILES)[]) {
    try {
      await fs.access(FILES[filename]);
    } catch {
      await initializeFile(filename);
    }
  }
}

// Helper functions for each data type
export async function getUsers(): Promise<User[]> {
  return readJSON<User[]>('users');
}

export async function saveUsers(users: User[]): Promise<void> {
  return writeJSON('users', users);
}

export async function getProducts(): Promise<Product[]> {
  return readJSON<Product[]>('products');
}

export async function saveProducts(products: Product[]): Promise<void> {
  return writeJSON('products', products);
}

export async function getCategories(): Promise<Category[]> {
  return readJSON<Category[]>('categories');
}

export async function saveCategories(categories: Category[]): Promise<void> {
  return writeJSON('categories', categories);
}

export async function getOrders(): Promise<Order[]> {
  return readJSON<Order[]>('orders');
}

export async function saveOrders(orders: Order[]): Promise<void> {
  return writeJSON('orders', orders);
}

export async function getConfig(): Promise<SiteConfig> {
  const config = await readJSON<SiteConfig>('config');
  let needsSave = false;
  
  // Ensure payment config exists (backwards compatibility)
  if (!config.payment) {
    config.payment = {
      slip2go: {
        enabled: true,
        secretKey: 'M6hNgodeWm2PhDhVVRTv5gPelaw42b8k5MjtUrka5mI=',
        bankName: 'ธนาคารกสิกรไทย',
        accountName: 'XDNZ Store',
        accountNumber: 'xxx-x-xxxxx-x',
        accountType: '01004',
        qrCodeUrl: '',
      },
      truemoney: {
        enabled: true,
        phoneNumber: '08xxxxxxxx',
      },
    };
    needsSave = true;
  }
  
  // Ensure branding config exists (backwards compatibility)
  if (!config.branding) {
    config.branding = {
      siteTitle: 'XDNZ Store - Digital Goods Shop',
      logoUrl: '',
      themeColor: '#7c3aed',
      accentColor: '#a855f7',
    };
    needsSave = true;
  }
  
  // Ensure social config exists (backwards compatibility)
  if (!config.social) {
    config.social = {
      discordUrl: '',
      facebookUrl: '',
      facebookPageId: '',
      facebookWidgetEnabled: false,
    };
    needsSave = true;
  }
  
  // Ensure contact config exists (backwards compatibility)
  if (!config.contact) {
    config.contact = {
      email: 'admin@xdnz.store',
      line: '@xdnzstore',
      phone: '',
    };
    needsSave = true;
  }
  
  // Save updated config if needed
  if (needsSave) {
    await writeJSON('config', config);
  }
  
  return config;
}

export async function saveConfig(config: SiteConfig): Promise<void> {
  return writeJSON('config', config);
}

// Generate unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export async function getTopupTransactions(): Promise<TopupTransaction[]> {
  return readJSON<TopupTransaction[]>('topup_transactions');
}

export async function saveTopupTransactions(transactions: TopupTransaction[]): Promise<void> {
  return writeJSON('topup_transactions', transactions);
}
