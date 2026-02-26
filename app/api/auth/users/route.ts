import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        const user = await getAuthUser();
        if (!user || user.role !== 'admin') { // Note: role is 'admin' in schema default
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
        }

        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json(users);
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao buscar usuários' }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const admin = await getAuthUser();
        if (!admin || admin.role !== 'admin') {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
        }

        const { id, role } = await req.json();

        // Prevent admin from removing their own admin role
        if (id === admin.userId && role !== 'admin') {
            return NextResponse.json({ error: 'Você não pode remover seu próprio cargo administrativo' }, { status: 400 });
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: { role },
        });

        return NextResponse.json(updatedUser);
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao atualizar usuário' }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const admin = await getAuthUser();
        if (!admin || admin.role !== 'admin') {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'ID não fornecido' }, { status: 400 });
        }

        if (id === admin.userId) {
            return NextResponse.json({ error: 'Você não pode excluir sua própria conta' }, { status: 400 });
        }

        await prisma.user.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao excluir usuário' }, { status: 500 });
    }
}
