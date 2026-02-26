import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { CartProvider } from '@/components/providers/cart-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: {
        default: 'Loja Stitch | Pelúcias, Acessórios e Muito Mais',
        template: '%s | Loja Stitch',
    },
    description:
        'A maior loja de produtos Stitch do Brasil. Pelúcias gigantes, papelaria fofa, acessórios e muito mais com entrega para todo o Brasil.',
    keywords: ['stitch', 'pelúcia', 'loja stitch', 'angel stitch', 'produtos stitch'],
    openGraph: {
        type: 'website',
        locale: 'pt_BR',
        url: process.env.NEXT_PUBLIC_SITE_URL,
        siteName: 'Loja Stitch',
        title: 'Loja Stitch | Pelúcias, Acessórios e Muito Mais',
        description:
            'A maior loja de produtos Stitch do Brasil. Pelúcias gigantes, papelaria fofa, acessórios e muito mais.',
    },
    twitter: {
        card: 'summary_large_image',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="pt-BR" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    enableSystem
                    disableTransitionOnChange
                >
                    <CartProvider>
                        {children}
                        <Toaster richColors position="top-right" />
                    </CartProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
