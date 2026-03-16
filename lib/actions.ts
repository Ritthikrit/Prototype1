'use server';

import { cookies } from 'next/headers';
import { 
  User, 
  Product, 
  Category, 
  Order, 
  SessionData, 
  ActionResponse, 
  Banner, 
  SiteConfig, 
  PaymentConfig, 
  TopupTransaction 
} from './types';

// ============================================
// MOCK DATA STORAGE (In-memory Only)
// ข้อมูลทั้งหมดจะเก็บไว้ใน RAM เท่านั้น ไม่มีการสร้างไฟล์ JSON
// ============================================

let mockUsers: User[] = [
  { id: 'u1', username: 'admin', password: 'password123', role: 'admin', credit: 5000 },
  { id: 'u2', username: 'user', password: 'password123', role: 'user', credit: 100 }
];

let mockProducts: Product[] = [
  { 
    id: 'p1', 
    name: 'Netflix Premium (1 Month)', 
    price: 149, 
    image_url: 'https://via.placeholder.com/300x200?text=Netflix', 
    category_id: 'c1', 
    stock_content: ['NF-EMAIL-001:PASS-123', 'NF-EMAIL-002:PASS-456'] 
  },
  { 
    id: 'p2', 
    name: 'YouTube Premium', 
    price: 35, 
    image_url: 'https://via.placeholder.com/300x200?text=YouTube', 
    category_id: 'c1', 
    stock_content: ['YT-INVITE-LINK-001'] 
  }
];

let mockCategories: Category[] = [
  { id: 'c1', name: 'Streaming', image_url: 'https://via.placeholder.com/100' }
];

let mockOrders: Order[] = [];
let mockTransactions: TopupTransaction[] = [];

let mockConfig: SiteConfig = {
  siteName: 'XDNZ STORE PROTOTYPE',
  banners: [
    { 
      id: 'b1', 
      title: 'WELCOME TO PREVIEW', 
      subtitle: 'ระบบนี้เป็นเพียงตัวอย่างสำหรับ Prototype ข้อมูลจะไม่ถูกบันทึกลงไฟล์จริง', 
      image_url: 'https://via.placeholder.com/1200x400?text=XDNZ+STORE+PROTOTYPE', 
      link: '#' 
    }
  ],
  branding: { siteTitle: 'XDNZ STORE PROTOTYPE', logoUrl: '', themeColor: '#9333ea', accentColor: '#f59e42' },
  social: { 
    discordUrl: '#', 
    facebookUrl: '#', 
    facebookPageId: '', 
    facebookWidgetEnabled: false 
  },
  contact: { email: 'support@example.com', line: '', phone: '081-xxx-xxxx' },
  payment: {
    slip2go: { 
      enabled: true, 
      secretKey: 'mock_key', 
      accountName: 'Ritthikrit Tosakul', 
      accountNumber: '081-525-1951', 
      bankName: 'PromptPay', 
      accountType: 'bank' 
    },
    truemoney: { enabled: true, phoneNumber: '0815251951' }
  }
};

// ============================================
// HELPERS
// ============================================

const SESSION_COOKIE = 'xdnz_session';

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

// ============================================
// AUTH ACTIONS
// ============================================

export async function getSession(): Promise<SessionData | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE);
  if (!sessionCookie) return null;
  try {
    return JSON.parse(sessionCookie.value) as SessionData;
  } catch {
    return null;
  }
}

export async function login(username: string, password: string): Promise<ActionResponse<SessionData>> {
  const user = mockUsers.find(u => u.username === username && u.password === password);
  if (!user) return { success: false, message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };

  const session: SessionData = { userId: user.id, username: user.username, role: user.role };
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify(session), { 
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  });

  return { success: true, message: 'เข้าสู่ระบบสำเร็จ', data: session };
}

export async function register(username: string, password: string): Promise<ActionResponse<SessionData>> {
  const existingUser = mockUsers.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (existingUser) return { success: false, message: 'ชื่อผู้ใช้นี้มีคนใช้แล้ว' };

  const newUser: User = {
    id: generateId(),
    username,
    password,
    role: 'user',
    credit: 50,
  };

  mockUsers.push(newUser);
  return login(username, password);
}

export async function logout(): Promise<ActionResponse> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  return { success: true, message: 'ออกจากระบบสำเร็จ' };
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session) return null;
  return mockUsers.find(u => u.id === session.userId) || null;
}

// ============================================
// PRODUCT & CATEGORY ACTIONS
// ============================================

export async function fetchProducts(): Promise<Product[]> {
  return mockProducts;
}

export async function fetchCategories(): Promise<Category[]> {
  return mockCategories;
}

export async function buyProduct(productId: string): Promise<ActionResponse<{ content: string }>> {
  const session = await getSession();
  if (!session) return { success: false, message: 'กรุณาเข้าสู่ระบบก่อนซื้อสินค้า' };

  const user = mockUsers.find(u => u.id === session.userId);
  const product = mockProducts.find(p => p.id === productId);

  if (!user || !product) return { success: false, message: 'ไม่พบข้อมูล' };
  if (product.stock_content.length === 0) return { success: false, message: 'สินค้าหมด' };
  if (user.credit < product.price) return { success: false, message: 'ยอดเงินไม่เพียงพอ' };

  // หักเงินและนำสินค้าออกจากสต็อกใน Memory
  user.credit -= product.price;
  const content = product.stock_content.shift()!;

  mockOrders.push({
    id: generateId(),
    user_id: user.id,
    product_name: product.name,
    content_delivered: content,
    date: new Date().toISOString(),
  });

  return { success: true, message: 'ซื้อสินค้าสำเร็จ!', data: { content } };
}

// ============================================
// TOPUP ACTIONS (Mocked)
// ============================================

export async function verifySlipPayment(base64Image: string): Promise<ActionResponse<{ amount: number; transactionId: string }>> {
  const session = await getSession();
  if (!session) return { success: false, message: 'กรุณาเข้าสู่ระบบก่อนเติมเงิน' };

  // Prototype Logic: ยอมรับสลิปจำลองและเติมเงินให้ 100 บาทเสมอ
  const amount = 100;
  const transactionId = `MOCK-SLIP-${generateId()}`;

  const user = mockUsers.find(u => u.id === session.userId);
  if (user) user.credit += amount;

  mockTransactions.push({
    id: generateId(),
    user_id: session.userId,
    type: 'slip',
    amount,
    status: 'success',
    transactionId,
    date: new Date().toISOString(),
  });

  return { success: true, message: `เติมเงินสำเร็จ (Mock) ${amount} บาท`, data: { amount, transactionId } };
}

export async function redeemTruemoneyVoucher(voucherUrl: string): Promise<ActionResponse<{ amount: number }>> {
  const session = await getSession();
  if (!session) return { success: false, message: 'กรุณาเข้าสู่ระบบก่อนเติมเงิน' };

  const amount = 50; 
  const user = mockUsers.find(u => u.id === session.userId);
  if (user) user.credit += amount;

  return { success: true, message: `เติมเงินจากซองสำเร็จ (Mock) ${amount} บาท`, data: { amount } };
}

// ============================================
// CONFIG & HISTORY
// ============================================

export async function getSiteConfig(): Promise<SiteConfig> {
  return mockConfig;
}

export async function getUserOrders(): Promise<Order[]> {
  const session = await getSession();
  if (!session) return [];
  return mockOrders.filter(o => o.user_id === session.userId).reverse();
}

export async function getUserTopupHistory(): Promise<TopupTransaction[]> {
  const session = await getSession();
  if (!session) return [];
  return mockTransactions.filter(t => t.user_id === session.userId).reverse();
}

export async function getPaymentConfig() {
  return {
    slip2go: mockConfig.payment.slip2go,
    truemoney: mockConfig.payment.truemoney,
  };
}