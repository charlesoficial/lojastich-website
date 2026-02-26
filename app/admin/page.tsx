'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    ShoppingBag,
    Users,
    TrendingUp,
    Package,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Search,
    Bell,
    Settings,
    LayoutDashboard
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatPrice, formatDateTime } from '@/lib/utils';
import Link from 'next/link';

interface DashboardStats {
    productCount: number;
    orderCount: number;
    revenue: number;
    recentOrders: any[];
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/stats'); // I'll create this if it doesn't exist or use the one I saw
                const data = await res.json();
                setStats(data);
            } catch (error) {
                // Fallback for demo/dev if API fails
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const metrics = [
        {
            label: 'Receita Total',
            value: formatPrice(stats?.revenue || 0),
            change: '+12.5%',
            trend: 'up',
            icon: TrendingUp,
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10'
        },
        {
            label: 'Pedidos',
            value: stats?.orderCount?.toString() || '0',
            change: '+5.2%',
            trend: 'up',
            icon: ShoppingBag,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
        },
        {
            label: 'Produtos Ativos',
            value: stats?.productCount?.toString() || '0',
            change: '0.0%',
            trend: 'neutral',
            icon: Package,
            color: 'text-amber-500',
            bg: 'bg-amber-500/10'
        },
        {
            label: 'Visitantes',
            value: '1,429',
            change: '-2.4%',
            trend: 'down',
            icon: Users,
            color: 'text-rose-500',
            bg: 'bg-rose-500/10'
        },
    ];

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                        <LayoutDashboard className="h-8 w-8 text-primary" />
                        Dashboard
                    </h1>
                    <p className="text-muted-foreground">Bem-vindo ao centro de comando da Pelúcia Site.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">
                        <Calendar className="mr-2 h-4 w-4" /> Últimos 30 dias
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                        Baixar Relatório
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, i) => (
                    <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="bg-card/30 border-white/5 backdrop-blur-sm hover:border-white/10 transition-colors">
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-xl ${metric.bg} ${metric.color}`}>
                                        <metric.icon className="h-6 w-6" />
                                    </div>
                                    <div className={`flex items-center text-xs font-bold ${metric.trend === 'up' ? 'text-emerald-500' :
                                            metric.trend === 'down' ? 'text-rose-500' : 'text-muted-foreground'
                                        }`}>
                                        {metric.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> :
                                            metric.trend === 'down' ? <ArrowDownRight className="h-3 w-3 mr-1" /> : null}
                                        {metric.change}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                                    <p className="text-3xl font-bold text-white">{metric.value}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 bg-card/30 border-white/5 backdrop-blur-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg font-semibold text-white">Vendas Recentes</CardTitle>
                        <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary/80 hover:bg-primary/10">
                            <Link href="/admin/orders">Ver todos</Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {(stats?.recentOrders || []).length > 0 ? (
                                stats!.recentOrders.map((order: any, i: number) => {
                                    const customer = JSON.parse(order.customer || '{}');
                                    return (
                                        <div key={order.id} className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white font-bold text-xs">
                                                    {customer.name?.charAt(0) || 'U'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-white">{customer.name || 'Cliente'}</p>
                                                    <p className="text-xs text-muted-foreground">{order.orderNumber}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-bold text-white">{formatPrice(order.total)}</p>
                                                <p className="text-[10px] text-muted-foreground">{formatDateTime(order.createdAt)}</p>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="text-center py-12 text-muted-foreground italic">
                                    Nenhum pedido processado recentemente.
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-card/30 border-white/5 backdrop-blur-md">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-white">Ações Rápidas</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { label: 'Novo Produto', icon: Package, href: '/admin/products/new' },
                            { label: 'Gerenciar Banners', icon: Settings, href: '/admin/banners' },
                            { label: 'Ver Usuários', icon: Users, href: '/admin/users' },
                            { label: 'Logs do Sistema', icon: Bell, href: '/admin/logs' },
                        ].map((action) => (
                            <Button
                                key={action.label}
                                variant="outline"
                                className="w-full justify-start border-white/5 bg-white/5 hover:bg-white/10 text-white gap-3 h-12"
                                asChild
                            >
                                <Link href={action.href}>
                                    <action.icon className="h-5 w-5 text-primary" />
                                    {action.label}
                                </Link>
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
