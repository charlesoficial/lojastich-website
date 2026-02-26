'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { FileUploader } from '@/components/admin/file-uploader';

const categories = ['pelucias', 'papelaria', 'brinquedos', 'acessorios', 'roupas'];

export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: '', description: '', image: '', category: 'pelucias',
        originalPrice: '', salePrice: '', badge: '', inStock: true,
        status: 'active', featured: false, details: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                ...form,
                originalPrice: parseFloat(form.originalPrice),
                salePrice: parseFloat(form.salePrice),
                details: form.details.split('\n').filter(Boolean),
                images: form.image ? [form.image] : [],
            };
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || 'Erro ao criar produto');
            }
            toast.success('Produto criado com sucesso!');
            router.push('/admin/products');
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const set = (key: string, value: any) => setForm((f) => ({ ...f, [key]: value }));

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex items-center gap-3">
                <Link href="/admin/products" className="p-2 rounded-xl hover:bg-accent transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                </Link>
                <h1 className="text-2xl font-bold">Novo Produto</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Informações Básicas</h2>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Nome do Produto *</label>
                        <input value={form.name} onChange={(e) => set('name', e.target.value)} required
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Descrição *</label>
                        <textarea value={form.description} onChange={(e) => set('description', e.target.value)} required rows={3}
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Detalhes (um por linha)</label>
                        <textarea value={form.details} onChange={(e) => set('details', e.target.value)} rows={4}
                            placeholder="Ex: 45cm de altura&#10;Material: Poliéster&#10;Lavável à mão"
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none text-sm" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Categoria *</label>
                            <select value={form.category} onChange={(e) => set('category', e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30">
                                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Badge (opcional)</label>
                            <input value={form.badge} onChange={(e) => set('badge', e.target.value)} placeholder="Ex: Mais Vendido"
                                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Preços</h2>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Preço Original (R$) *</label>
                            <input type="number" step="0.01" value={form.originalPrice} onChange={(e) => set('originalPrice', e.target.value)} required
                                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Preço Promocional (R$) *</label>
                            <input type="number" step="0.01" value={form.salePrice} onChange={(e) => set('salePrice', e.target.value)} required
                                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Imagem do Produto</h2>
                    <FileUploader
                        value={form.image}
                        onChange={(url) => set('image', url)}
                    />
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                    <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Configurações</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { key: 'inStock', label: 'Em Estoque' },
                            { key: 'featured', label: 'Destaque' },
                        ].map(({ key, label }) => (
                            <label key={key} className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={(form as any)[key]} onChange={(e) => set(key, e.target.checked)}
                                    className="w-4 h-4 rounded accent-primary" />
                                <span className="text-sm">{label}</span>
                            </label>
                        ))}
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Status</label>
                            <select value={form.status} onChange={(e) => set('status', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none">
                                <option value="active">Ativo</option>
                                <option value="inactive">Inativo</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pb-6">
                    <Link href="/admin/products"
                        className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-accent transition-colors">
                        Cancelar
                    </Link>
                    <button type="submit" disabled={loading}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-all disabled:opacity-60">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        Criar Produto
                    </button>
                </div>
            </form>
        </div>
    );
}
