import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';
import { parseJsonField, slugify } from '@/lib/utils';
import { z } from 'zod';

const updateSchema = z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
    details: z.array(z.string()).optional(),
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
    originalPrice: z.number().positive().optional(),
    salePrice: z.number().positive().optional(),
    category: z.string().optional(),
    badge: z.string().nullable().optional(),
    inStock: z.boolean().optional(),
    status: z.enum(['active', 'inactive']).optional(),
    featured: z.boolean().optional(),
});

// GET /api/products/[id]
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const product = await prisma.product.findUnique({ where: { id: params.id } });
        if (!product) return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 });
        return NextResponse.json({
            ...product,
            images: parseJsonField<string[]>(product.images, [product.image]),
            details: parseJsonField<string[]>(product.details, []),
        });
    } catch {
        return NextResponse.json({ error: 'Erro ao buscar produto' }, { status: 500 });
    }
}

// PATCH /api/products/[id]
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    try {
        const body = await req.json();
        const data = updateSchema.parse(body);
        const updateData: any = { ...data };
        if (data.details) updateData.details = JSON.stringify(data.details);
        if (data.images) updateData.images = JSON.stringify(data.images);
        if (data.name) updateData.slug = slugify(data.name);
        if (data.originalPrice && data.salePrice) {
            updateData.discount = Math.round(((data.originalPrice - data.salePrice) / data.originalPrice) * 100);
        }

        const product = await prisma.product.update({ where: { id: params.id }, data: updateData });
        await prisma.activityLog.create({
            data: { action: 'UPDATE', resource: 'product', userId: user.userId, details: `Produto atualizado: ${params.id}` },
        });
        return NextResponse.json(product);
    } catch (error) {
        if (error instanceof z.ZodError) return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
        return NextResponse.json({ error: 'Erro ao atualizar produto' }, { status: 500 });
    }
}

// DELETE /api/products/[id]
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    try {
        await prisma.product.delete({ where: { id: params.id } });
        await prisma.activityLog.create({
            data: { action: 'DELETE', resource: 'product', userId: user.userId, details: `Produto excluído: ${params.id}` },
        });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Erro ao excluir produto' }, { status: 500 });
    }
}
