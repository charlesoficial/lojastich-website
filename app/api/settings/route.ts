import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

// GET /api/settings
export async function GET() {
    try {
        const settings = await prisma.siteSetting.findMany();
        const map: Record<string, string> = {};
        settings.forEach((s) => { map[s.key] = s.value; });
        return NextResponse.json(map);
    } catch {
        return NextResponse.json({ error: 'Erro ao buscar configurações' }, { status: 500 });
    }
}

// POST /api/settings - upsert key/value pairs
export async function POST(req: NextRequest) {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

    try {
        const body = await req.json() as Record<string, string>;

        await Promise.all(
            Object.entries(body).map(([key, value]) =>
                prisma.siteSetting.upsert({
                    where: { key },
                    create: { key, value },
                    update: { value },
                })
            )
        );

        await prisma.activityLog.create({
            data: { action: 'UPDATE', resource: 'settings', userId: user.userId, details: `Configurações atualizadas` },
        });

        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: 'Erro ao salvar configurações' }, { status: 500 });
    }
}
