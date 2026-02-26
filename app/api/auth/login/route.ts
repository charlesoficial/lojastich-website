import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, signToken } from '@/lib/auth';
import { z } from 'zod';

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

export async function POST(req: NextRequest) {
    const requestId = Math.random().toString(36).substring(7);
    const fs = require('fs');
    fs.appendFileSync('dev_log.txt', `\n[${new Date().toISOString()}] [${requestId}] Login Attempt Started\n`);

    try {
        const body = await req.json();
        const { email, password } = schema.parse(body);

        fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] Body parsed: ${email}\n`);

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] User not found\n`);
            return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
        }

        const valid = await verifyPassword(password, user.password);
        if (!valid) {
            fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] Invalid password\n`);
            return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
        }

        if (user.role !== 'admin') {
            fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] Not admin\n`);
            return NextResponse.json({ error: 'Acesso não autorizado' }, { status: 403 });
        }

        const token = signToken({ userId: user.id, email: user.email, role: user.role, name: user.name });

        // Log activity
        await prisma.activityLog.create({
            data: { action: 'LOGIN', resource: 'auth', userId: user.id, details: `Login de ${email} via ${requestId}` },
        });

        fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] Login Success, setting cookie\n`);

        const response = NextResponse.json({ success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
        response.cookies.set('admin-token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
        });

        return response;
    } catch (error) {
        fs.appendFileSync('dev_log.txt', `[${new Date().toISOString()}] [${requestId}] EXCEPTION: ${error instanceof Error ? error.message : String(error)}\n`);
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
        }

        console.error('Login Error:', error);
        return NextResponse.json({ error: 'Erro Interno no Servidor (Login)' }, { status: 500 });
    }
}
