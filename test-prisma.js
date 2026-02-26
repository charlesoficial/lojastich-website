const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const settings = await prisma.activityLog.findMany({ take: 1 });
        console.log('Database connection success:', settings);
    } catch (e) {
        console.error('Database connection error:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
