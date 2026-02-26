import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';
import { generateOrderNumber } from '@/lib/utils';
import { z } from 'zod';

const orderSchema = z.object({
    customer: z.object({ name: z.string(), email: z.string().email(), phone: z.string().optional() }),
    items: z.array(z.object({ productId: z.string(), quantity: z.number().positive(), price: z.number().positive() })),
    couponCode: z.string().optional(),
});

export async function GET(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const export_csv = searchParams.get('export');

    const where = status ? { status } : {};
    const orders = await prisma.order.findMany({
        where,
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: 'desc' },
    });

    if (export_csv === 'csv') {
        const rows = ['Nº Pedido,Cliente,Total,Status,Data'];
        for (const o of orders) {
            let customer = 'N/A';
            try { customer = JSON.parse(o.customer).name; } catch { }
            rows.push(`${o.orderNumber},${customer},${o.total},${o.status},${o.createdAt.toISOString()}`);
        }
        return new NextResponse(rows.join('\n'), {
            headers: { 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename=pedidos.csv' },
        });
    }

    return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const data = orderSchema.parse(body);

        let discount = 0;
        if (data.couponCode) {
            const coupon = await prisma.coupon.findUnique({ where: { code: data.couponCode, active: true } });
            if (coupon) {
                const subtotal = data.items.reduce((s, i) => s + i.price * i.quantity, 0);
                discount = coupon.type === 'percentage' ? subtotal * (coupon.value / 100) : coupon.value;
                await prisma.coupon.update({ where: { id: coupon.id }, data: { uses: { increment: 1 } } });
            }
        }

        const subtotal = data.items.reduce((s, i) => s + i.price * i.quantity, 0);
        const total = Math.max(0, subtotal - discount);

        const order = await prisma.order.create({
            data: {
                orderNumber: generateOrderNumber(),
                customer: JSON.stringify(data.customer),
                subtotal,
                discount,
                total,
                couponCode: data.couponCode,
                items: {
                    create: data.items.map((i) => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
                },
            },
            include: { items: true },
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
        return NextResponse.json({ error: 'Erro ao criar pedido' }, { status: 500 });
    }
}
