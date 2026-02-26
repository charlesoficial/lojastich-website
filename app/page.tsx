import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';
import StoreHeader from '@/components/store/store-header';
import StoreFooter from '@/components/store/store-footer';
import HeroSection from '@/components/store/hero-section';
import ProductGrid from '@/components/store/product-grid';
import TrustBanner from '@/components/store/trust-banner';
import CartDrawer from '@/components/store/cart-drawer';
import MaintenancePage from '@/components/store/maintenance-page';

async function getSiteSettings() {
    try {
        const settings = await prisma.siteSetting.findMany();
        const settingsMap: Record<string, string> = {};
        settings.forEach((s) => { settingsMap[s.key] = s.value; });
        return settingsMap;
    } catch {
        return {};
    }
}

async function getProducts() {
    try {
        const products = await prisma.product.findMany({
            where: { status: 'active' },
            orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
        });
        return products.map((p) => ({
            ...p,
            images: parseJsonField<string[]>(p.images, [p.image]),
            details: parseJsonField<string[]>(p.details, []),
        }));
    } catch {
        return [];
    }
}

async function getBanners() {
    try {
        return await prisma.banner.findMany({
            where: { active: true },
            orderBy: { order: 'asc' },
        });
    } catch {
        return [];
    }
}

export default async function HomePage() {
    const [settings, products, banners] = await Promise.all([
        getSiteSettings(),
        getProducts(),
        getBanners(),
    ]);

    const maintenance = settings['maintenance_mode'] === 'true';
    if (maintenance) return <MaintenancePage />;

    return (
        <div className="min-h-screen bg-background">
            <StoreHeader />
            <CartDrawer />
            <main>
                <HeroSection banners={banners} />
                <TrustBanner />
                <ProductGrid products={products} />
            </main>
            <StoreFooter />
        </div>
    );
}
