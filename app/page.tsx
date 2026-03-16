// app/page.tsx (Prototype Version)
import HeroCarousel from "@/components/HeroCarousel";
import MenuGrid from "@/components/MenuGrid";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  // Mock Data สำหรับ Prototype
  const mockBanners = [
    { id: '1', title: 'PROTOTYPE BANNER', subtitle: 'Feature preview mode active', image_url: 'https://via.placeholder.com/1200x400?text=Banner+Space', link: '#' }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Visual Marker: ระบุสถานะ Prototype */}
      <div className="bg-yellow-100 text-yellow-800 text-xs text-center py-1 font-mono">
        PREVIEW MODE
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-6">
        <HeroCarousel banners={mockBanners} />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8 border-b border-dashed border-gray-200">
        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">Quick Navigation</h2>
        <MenuGrid />
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 underline decoration-purple-500 decoration-4">
              Explore Items
            </h2>
          </div>
        </div>
        {/* ส่ง Empty Array หรือ Mock เข้าไปเพื่อโชว์ Loading/Empty State */}
        <ProductGrid products={[]} categories={[]} />
      </section>
      </div>
  )}