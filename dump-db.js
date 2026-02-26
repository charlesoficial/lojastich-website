const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const products = await prisma.product.findMany();
        console.log('Products:', JSON.stringify(products, null, 2));
        const banners = await prisma.banner.findMany();
        console.log('Banners:', JSON.stringify(banners, null, 2));
        const settings = await prisma.siteSetting.findMany();
        console.log('Settings:', JSON.stringify(settings, null, 2));
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
