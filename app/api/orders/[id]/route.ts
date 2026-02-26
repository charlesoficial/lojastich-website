import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const order = await prisma.order.findUnique({
        where: { id: params.id },
        include: { items: { include: { product: true } } },
    });

    if (!order) return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 });

    return NextResponse.json(order);
}

export async function PATCH(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    try {
        const body = await req.json();
        const order = await prisma.order.update({
            where: { id: params.id },
            data: body,
        });

        // Log activity
        await prisma.activityLog.create({
            data: {
                userId: user.userId,
                action: 'UPDATE',
                resource: 'order',
                details: `Pedido ${order.orderNumber} atualizado: ${JSON.stringify(body)}`,
            },
        });

        return NextResponse.json(order);
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao atualizar pedido' }, { status: 500 });
    }
}
