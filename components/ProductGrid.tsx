// components/ProductGrid.tsx (Prototype Style)
'use client';

export default function ProductGrid({ products }: any) {
  // ถ้าไม่มีสินค้า ให้โชว์ Skeleton Placeholder
  if (products.length === 0) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="border border-gray-100 rounded-2xl p-4 space-y-4">
            <div className="aspect-[4/3] bg-gray-200 rounded-xl animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-gray-100 rounded w-1/2 animate-pulse" />
            <div className="h-10 bg-purple-50 rounded-lg w-full animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    /* Render สินค้าตามปกติ... */
    <div>Actual Grid Content</div>
  );
}