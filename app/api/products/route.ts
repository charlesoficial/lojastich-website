import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';
import { parseJsonField, slugify } from '@/lib/utils';
import { z } from 'zod';

const productSchema = z.object({
    name: z.string().min(2),
    description: z.string(),
    details: z.array(z.string()).default([]),
    image: z.string(),
    images: z.array(z.string()).default([]),
    originalPrice: z.number().positive(),
    salePrice: z.number().positive(),
    category: z.string(),
    badge: z.string().optional(),
    inStock: z.boolean().default(true),
    status: z.enum(['active', 'inactive']).default('active'),
    featured: z.boolean().default(false),
});

// GET /api/products - List all (public)
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category');
        const status = searchParams.get('status') || 'active';
        const featured = searchParams.get('featured');

        const where: any = { status };
        if (category && category !== 'todos') where.category = category;
        if (featured) where.featured = true;

        const products = await prisma.product.findMany({
            where,
            orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
        });

        return NextResponse.json(products.map((p) => ({
            ...p,
            images: parseJsonField<string[]>(p.images, [p.image]),
            details: parseJsonField<string[]>(p.details, []),
        })));
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao buscar produtos' }, { status: 500 });
    }
}

// POST /api/products - Create (admin only)
export async function POST(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    try {
        const body = await req.json();
        const data = productSchema.parse(body);

        const slug = slugify(data.name);
        const discount = Math.round(((data.originalPrice - data.salePrice) / data.originalPrice) * 100);

        const product = await prisma.product.create({
            data: {
                ...data,
                slug,
                discount,
                details: JSON.stringify(data.details),
                images: JSON.stringify(data.images),
            },
        });

        await prisma.activityLog.create({
            data: { action: 'CREATE', resource: 'product', userId: user.userId, details: `Produto criado: ${data.name}` },
        });

        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: 'Dados inválidos', details: error.errors }, { status: 400 });
        }
        console.error(error);
        return NextResponse.json({ error: 'Erro ao criar produto' }, { status: 500 });
    }
}
