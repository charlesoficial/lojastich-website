'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Package, ShoppingBag, Users, Settings,
    LogOut, ChevronLeft, ChevronRight, Image as ImageIcon,
    Activity, Tag, FileText, Megaphone
} from 'lucide-react';
import { toast } from 'sonner';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { href: '/admin/products', label: 'Produtos', icon: Package },
    { href: '/admin/orders', label: 'Pedidos', icon: ShoppingBag },
    { href: '/admin/coupons', label: 'Cupons', icon: Tag },
    { href: '/admin/banners', label: 'Banners', icon: Megaphone },
    { href: '/admin/users', label: 'Usuários', icon: Users },
    { href: '/admin/logs', label: 'Logs', icon: Activity },
    { href: '/admin/settings', label: 'Configurações', icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            toast.success('Logout realizado com sucesso');
            router.replace('/admin/login');
        } catch {
            toast.error('Erro ao fazer logout');
        }
    };

    const isActive = (href: string, exact?: boolean) =>
        exact ? pathname === href : (pathname ?? '').startsWith(href);

    return (
        <motion.aside
            animate={{ width: collapsed ? 64 : 240 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="relative flex flex-col bg-card border-r border-border overflow-hidden shrink-0 z-10"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-border min-h-[60px]">
                {!collapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <p className="font-bold text-sm gradient-text">🐾 Loja Stitch</p>
                        <p className="text-[10px] text-muted-foreground">Painel Admin</p>
                    </motion.div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="ml-auto p-1.5 rounded-lg hover:bg-accent transition-colors"
                    aria-label="Recolher menu"
                >
                    {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-2 space-y-0.5 overflow-hidden">
                {navItems.map(({ href, label, icon: Icon, exact }) => {
                    const active = isActive(href, exact);
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${active
                                ? 'bg-primary text-primary-foreground shadow-sm'
                                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                }`}
                        >
                            <Icon className="w-4 h-4 shrink-0" />
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        className="overflow-hidden whitespace-nowrap"
                                    >
                                        {label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-2 border-t border-border">
                <Link
                    href="/"
                    target="_blank"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all"
                >
                    <FileText className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="whitespace-nowrap">Ver Site</span>}
                </Link>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="whitespace-nowrap">Sair</span>}
                </button>
            </div>
        </motion.aside>
    );
}
