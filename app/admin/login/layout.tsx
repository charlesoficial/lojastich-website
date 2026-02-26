import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Login Admin | Loja Stitch',
    robots: { index: false },
};

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
            {children}
        </div>
    );
}
