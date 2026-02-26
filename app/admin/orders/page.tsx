'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Download,
    Filter,
    ShoppingBag,
    Clock,
    CheckCircle2,
    Truck,
    AlertCircle,
    Eye,
    ChevronDown,
    MapPin,
    Phone,
    Mail,
    Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { formatPrice, formatDateTime, parseJsonField } from '@/lib/utils';

// Status color mapping
const statusMap: Record<string, { label: string; color: string; icon: any }> = {
    pending: { label: 'Pendente', color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20', icon: Clock },
    processing: { label: 'Em Processamento', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', icon: Package },
    shipped: { label: 'Enviado', color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20', icon: Truck },
    delivered: { label: 'Entregue', color: 'bg-green-500/10 text-green-500 border-green-500/20', icon: CheckCircle2 },
    cancelled: { label: 'Cancelado', color: 'bg-red-500/10 text-red-500 border-red-500/20', icon: AlertCircle },
};

interface OrderItem {
    id: string;
    product: { name: string; image: string };
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    orderNumber: string;
    customer: string; // JSON string
    total: number;
    status: string;
    createdAt: string;
    items: OrderItem[];
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders');
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error('Erro ao carregar pedidos');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const res = await fetch(`/api/orders/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
                toast.success('Status atualizado');
            }
        } catch (error) {
            toast.error('Erro ao atualizar status');
        }
    };

    const downloadCSV = () => {
        window.open('/api/orders?export=csv', '_blank');
    };

    const filteredOrders = orders.filter(order => {
        const customer = parseJsonField(order.customer, { name: '', email: '' });
        const matchesSearch =
            order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
            customer.name.toLowerCase().includes(search.toLowerCase()) ||
            customer.email.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = !statusFilter || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Gestão de Pedidos</h1>
                    <p className="text-muted-foreground">Acompanhe as vendas e gerencie o fluxo de entrega.</p>
                </div>
                <Button onClick={downloadCSV} variant="outline" className="border-white/10 hover:bg-white/5 text-white">
                    <Download className="mr-2 h-4 w-4" /> Exportar CSV
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(statusMap).map(([key, value]) => {
                    const count = orders.filter(o => o.status === key).length;
                    return (
                        <Card key={key} className="bg-card/30 border-white/5 hover:border-white/10 transition-colors cursor-pointer" onClick={() => setStatusFilter(statusFilter === key ? null : key)}>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-medium text-muted-foreground uppercase">{value.label}</p>
                                    <p className="text-2xl font-bold text-white">{count}</p>
                                </div>
                                <div className={`p-2 rounded-lg ${value.color.split(' ')[0]}`}>
                                    <value.icon className="h-5 w-5" />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por Nº do pedido, cliente ou email..."
                        className="pl-10 bg-card/20 border-white/10 text-white focus-visible:ring-primary/50"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="border-white/10 text-white min-w-[180px]">
                            <Filter className="mr-2 h-4 w-4" />
                            {statusFilter ? statusMap[statusFilter].label : 'Todos os Status'}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-slate-900 border-white/10 text-white">
                        <DropdownMenuItem onClick={() => setStatusFilter(null)}>Todos os Status</DropdownMenuItem>
                        {Object.entries(statusMap).map(([key, value]) => (
                            <DropdownMenuItem key={key} onClick={() => setStatusFilter(key)}>
                                {value.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="bg-card/20 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                            <tr>
                                <th className="px-6 py-4">Nº Pedido</th>
                                <th className="px-6 py-4">Cliente</th>
                                <th className="px-6 py-4">Data</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            <AnimatePresence mode="popLayout">
                                {loading ? (
                                    Array(5).fill(0).map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-6 py-8 h-4 bg-white/5" />
                                        </tr>
                                    ))
                                ) : filteredOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground italic">
                                            Nenhum pedido encontrado.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredOrders.map((order) => {
                                        const customer = parseJsonField(order.customer, { name: 'Anônimo', email: '', phone: '' });
                                        const status = statusMap[order.status] || statusMap.pending;
                                        const StatusIcon = status.icon;

                                        return (
                                            <motion.tr
                                                key={order.id}
                                                layout
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="hover:bg-white/5 transition-colors group"
                                            >
                                                <td className="px-6 py-4">
                                                    <span className="font-mono font-medium text-primary">#{order.orderNumber}</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="font-medium text-white">{customer.name}</span>
                                                        <span className="text-xs text-muted-foreground">{customer.email}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-muted-foreground">
                                                    {formatDateTime(order.createdAt)}
                                                </td>
                                                <td className="px-6 py-4 font-semibold text-white">
                                                    {formatPrice(order.total)}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger className={`flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${status.color} hover:brightness-125`}>
                                                            <StatusIcon className="h-3 w-3" />
                                                            {status.label}
                                                            <ChevronDown className="h-3 w-3 opacity-50" />
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent className="bg-slate-900 border-white/10 text-white">
                                                            {Object.entries(statusMap).map(([key, value]) => (
                                                                <DropdownMenuItem key={key} onClick={() => updateStatus(order.id, key)} className="flex items-center gap-2">
                                                                    <value.icon className="h-4 w-4" />
                                                                    {value.label}
                                                                </DropdownMenuItem>
                                                            ))}
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-muted-foreground group-hover:text-white transition-colors">
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                </td>
                                            </motion.tr>
                                        );
                                    })
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
