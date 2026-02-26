'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Trash2,
    Edit2,
    ExternalLink,
    Image as ImageIcon,
    Check,
    X,
    Layout
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import Image from 'next/image';
import Link from 'next/link';

interface Banner {
    id: string;
    title: string;
    subtitle: string | null;
    image: string | null;
    link: string | null;
    active: boolean;
    order: number;
}

export default function BannersPage() {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchBanners();
    }, []);

    const fetchBanners = async () => {
        try {
            const res = await fetch('/api/banners');
            const data = await res.json();
            setBanners(data);
        } catch (error) {
            toast.error('Erro ao carregar banners');
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (banner: Banner) => {
        try {
            const res = await fetch('/api/banners', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: banner.id, active: !banner.active }),
            });

            if (res.ok) {
                setBanners(banners.map(b =>
                    b.id === banner.id ? { ...b, active: !b.active } : b
                ));
                toast.success(`Banner ${!banner.active ? 'ativado' : 'desativado'}`);
            }
        } catch (error) {
            toast.error('Erro ao atualizar status');
        }
    };

    const deleteBanner = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir este banner?')) return;

        try {
            const res = await fetch(`/api/banners?id=${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setBanners(banners.filter(b => b.id !== id));
                toast.success('Banner excluído com sucesso');
            }
        } catch (error) {
            toast.error('Erro ao excluir banner');
        }
    };

    const filteredBanners = banners.filter(banner =>
        banner.title.toLowerCase().includes(search.toLowerCase()) ||
        (banner.subtitle?.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Banners do Home</h1>
                    <p className="text-muted-foreground">Gerencie os banners de destaque da página inicial.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90" asChild>
                    <Link href="/admin/banners/new">
                        <Plus className="mr-2 h-4 w-4" /> Novo Banner
                    </Link>
                </Button>
            </div>

            <div className="flex items-center space-x-2 bg-card p-4 rounded-xl border shadow-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Buscar banners..."
                    className="border-none focus-visible:ring-0 bg-transparent"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {loading ? (
                        Array(3).fill(0).map((_, i) => (
                            <Card key={i} className="animate-pulse">
                                <CardContent className="p-0 aspect-[21/9] bg-muted" />
                            </Card>
                        ))
                    ) : filteredBanners.length === 0 ? (
                        <div className="col-span-full py-12 text-center text-muted-foreground">
                            Nenhum banner encontrado.
                        </div>
                    ) : (
                        filteredBanners.map((banner) => (
                            <motion.div
                                key={banner.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                            >
                                <Card className="overflow-hidden group border-none shadow-lg bg-card/50 backdrop-blur-sm">
                                    <div className="relative aspect-[21/9] overflow-hidden">
                                        {banner.image ? (
                                            <Image
                                                src={banner.image}
                                                alt={banner.title}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-muted flex items-center justify-center">
                                                <ImageIcon className="h-8 w-8 text-muted-foreground/50" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                            <div className="flex gap-2 w-full justify-end">
                                                <Button size="icon" variant="secondary" className="h-8 w-8" asChild>
                                                    <Link href={`/admin/banners/${banner.id}`}>
                                                        <Edit2 className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="destructive"
                                                    className="h-8 w-8"
                                                    onClick={() => deleteBanner(banner.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <Badge
                                            className={`absolute top-2 left-2 ${banner.active ? 'bg-green-500' : 'bg-red-500'}`}
                                        >
                                            {banner.active ? 'Ativo' : 'Inativo'}
                                        </Badge>
                                    </div>
                                    <CardContent className="p-4 space-y-2">
                                        <div className="flex items-start justify-between">
                                            <h3 className="font-semibold truncate">{banner.title}</h3>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className={`h-7 px-2 ${banner.active ? 'text-green-500' : 'text-red-500'}`}
                                                onClick={() => toggleStatus(banner)}
                                            >
                                                {banner.active ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                                                {banner.active ? 'Ativo' : 'Pausar'}
                                            </Button>
                                        </div>
                                        {banner.subtitle && (
                                            <p className="text-sm text-muted-foreground line-clamp-1">{banner.subtitle}</p>
                                        )}
                                        <div className="flex items-center text-xs text-muted-foreground gap-2 pt-2 border-t">
                                            <Layout className="h-3 w-3" /> Ordem: {banner.order}
                                            {banner.link && (
                                                <span className="flex items-center text-primary ml-auto">
                                                    Link <ExternalLink className="h-3 w-3 ml-1" />
                                                </span>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
