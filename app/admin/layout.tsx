import type { Metadata } from 'next';
import AdminSidebar from '@/components/admin/admin-sidebar';

export const metadata: Metadata = {
    title: { default: 'Admin | Loja Stitch', template: '%s | Admin' },
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <AdminSidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
                    {children}
                </main>
            </div>
        </div>
    );
}
