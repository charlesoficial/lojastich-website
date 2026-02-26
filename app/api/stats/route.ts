import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        const user = await getAuthUser();
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
        }

        const [productCount, orderCount, recentOrders] = await Promise.all([
            prisma.product.count({ where: { status: 'active' } }),
            prisma.order.count(),
            prisma.order.findMany({
                orderBy: { createdAt: 'desc' },
                take: 5,
            }),
        ]);

        const revenueAgg = await prisma.order.aggregate({
            where: { status: { in: ['paid', 'shipped', 'delivered'] } },
            _sum: { total: true },
        });

        return NextResponse.json({
            productCount,
            orderCount,
            revenue: revenueAgg._sum.total || 0,
            recentOrders,
        });
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao buscar estatísticas' }, { status: 500 });
    }
}
