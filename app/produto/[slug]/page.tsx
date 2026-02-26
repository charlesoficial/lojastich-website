import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { parseJsonField } from '@/lib/utils';
import type { Metadata } from 'next';
import ProductDetailClient from '@/components/store/product-detail-client';
import StoreHeader from '@/components/store/store-header';
import StoreFooter from '@/components/store/store-footer';
import CartDrawer from '@/components/store/cart-drawer';

interface Props {
    params: { slug: string };
}

async function getProduct(slug: string) {
    try {
        const product = await prisma.product.findUnique({ where: { slug } });
        if (!product) return null;
        return {
            ...product,
            images: parseJsonField<string[]>(product.images, [product.image]),
            details: parseJsonField<string[]>(product.details, []),
        };
    } catch {
        return null;
    }
}

async function getRelated(category: string, excludeId: string) {
    try {
        const products = await prisma.product.findMany({
            where: { category, id: { not: excludeId }, status: 'active' },
            take: 4,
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = await getProduct(params.slug);
    if (!product) return { title: 'Produto não encontrado' };
    return {
        title: product.name,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [{ url: product.image }],
        },
    };
}

export default async function ProductPage({ params }: Props) {
    const product = await getProduct(params.slug);
    if (!product) notFound();

    const related = await getRelated(product.category, product.id);

    return (
        <div className="min-h-screen bg-background">
            <StoreHeader />
            <CartDrawer />
            <ProductDetailClient product={product} related={related} />
            <StoreFooter />
        </div>
    );
}
