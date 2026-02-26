'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Search, Package, Star, ToggleLeft, ToggleRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
    id: string;
    name: string;
    image: string;
    salePrice: number;
    originalPrice: number;
    category: string;
    status: string;
    featured: boolean;
    inStock: boolean;
    badge?: string | null;
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [deleting, setDeleting] = useState<string | null>(null);

    const fetchProducts = async () => {
        try {
            const res = await fetch('/api/products?status=all');
            const data = await res.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch {
            toast.error('Erro ao carregar produtos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Excluir "${name}"? Esta ação não pode ser desfeita.`)) return;
        setDeleting(id);
        try {
            const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error();
            setProducts((prev) => prev.filter((p) => p.id !== id));
            toast.success('Produto excluído com sucesso');
        } catch {
            toast.error('Erro ao excluir produto');
        } finally {
            setDeleting(null);
        }
    };

    const handleToggleFeatured = async (id: string, featured: boolean) => {
        try {
            await fetch(`/api/products/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ featured: !featured }),
            });
            setProducts((prev) => prev.map((p) => p.id === id ? { ...p, featured: !featured } : p));
            toast.success(featured ? 'Removido dos destaques' : 'Adicionado aos destaques');
        } catch {
            toast.error('Erro ao atualizar produto');
        }
    };

    const handleToggleStatus = async (id: string, status: string) => {
        const newStatus = status === 'active' ? 'inactive' : 'active';
        try {
            await fetch(`/api/products/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            setProducts((prev) => prev.map((p) => p.id === id ? { ...p, status: newStatus } : p));
            toast.success(newStatus === 'active' ? 'Produto ativado' : 'Produto desativado');
        } catch {
            toast.error('Erro ao atualizar status');
        }
    };

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Produtos</h1>
                    <p className="text-muted-foreground text-sm">{products.length} produto(s) cadastrado(s)</p>
                </div>
                <Link
                    href="/admin/products/new"
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-all hover:shadow-lg"
                >
                    <Plus className="w-4 h-4" /> Novo Produto
                </Link>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar produtos..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
            </div>

            {/* Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                        <Package className="w-10 h-10 mb-3 opacity-40" />
                        <p>Nenhum produto encontrado</p>
                        <Link href="/admin/products/new" className="text-sm text-primary mt-2 hover:underline">
                            Criar primeiro produto
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-muted/40 text-muted-foreground text-xs">
                                    <th className="text-left px-4 py-3 font-medium">Produto</th>
                                    <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Categoria</th>
                                    <th className="text-right px-4 py-3 font-medium">Preço</th>
                                    <th className="text-center px-4 py-3 font-medium hidden sm:table-cell">Status</th>
                                    <th className="text-center px-4 py-3 font-medium hidden lg:table-cell">Destaque</th>
                                    <th className="text-right px-4 py-3 font-medium">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence initial={false}>
                                    {filtered.map((product) => (
                                        <motion.tr
                                            key={product.id}
                                            layout
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-accent flex-shrink-0">
                                                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                                                    </div>
                                                    <p className="font-medium line-clamp-1">{product.name}</p>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 hidden md:table-cell">
                                                <span className="capitalize text-muted-foreground">{product.category}</span>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div>
                                                    <p className="font-semibold text-primary">{formatPrice(product.salePrice)}</p>
                                                    <p className="text-[10px] text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-center hidden sm:table-cell">
                                                <button
                                                    onClick={() => handleToggleStatus(product.id, product.status)}
                                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${product.status === 'active'
                                                            ? 'bg-green-100 text-green-700 dark:bg-green-950/30'
                                                            : 'bg-red-100 text-red-700 dark:bg-red-950/30'
                                                        }`}
                                                >
                                                    {product.status === 'active' ? 'Ativo' : 'Inativo'}
                                                </button>
                                            </td>
                                            <td className="px-4 py-3 text-center hidden lg:table-cell">
                                                <button onClick={() => handleToggleFeatured(product.id, product.featured)}>
                                                    <Star className={`w-4 h-4 mx-auto transition-colors ${product.featured ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                                                </button>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/products/${product.id}`}
                                                        className="p-1.5 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(product.id, product.name)}
                                                        disabled={deleting === product.id}
                                                        className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors text-muted-foreground disabled:opacity-50"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
