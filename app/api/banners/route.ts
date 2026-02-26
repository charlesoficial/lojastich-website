import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';
import { z } from 'zod';

const bannerSchema = z.object({
    title: z.string().min(1),
    subtitle: z.string().optional(),
    image: z.string().optional(),
    link: z.string().optional(),
    active: z.boolean().default(true),
    order: z.number().default(0),
});

export async function GET() {
    const banners = await prisma.banner.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json(banners);
}

export async function POST(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const body = await req.json();
    const data = bannerSchema.parse(body);
    const banner = await prisma.banner.create({ data });
    return NextResponse.json(banner, { status: 201 });
}

export async function PATCH(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const body = await req.json();
    const { id, ...data } = body;
    const banner = await prisma.banner.update({ where: { id }, data });
    return NextResponse.json(banner);
}

export async function DELETE(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    const { id } = await req.json();
    await prisma.banner.delete({ where: { id } });
    return NextResponse.json({ success: true });
}
