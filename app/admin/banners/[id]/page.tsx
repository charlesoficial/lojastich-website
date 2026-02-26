'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { FileUploader } from '@/components/admin/file-uploader';
import { toast } from 'sonner';
import Link from 'next/link';
import Image from 'next/image';

export default function EditBannerPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState({
        id: '',
        title: '',
        subtitle: '',
        image: '',
        link: '',
        active: true,
        order: 0,
    });

    useEffect(() => {
        fetchBanner();
    }, []);

    const fetchBanner = async () => {
        try {
            const res = await fetch(`/api/banners?id=${params.id}`);
            const data = await res.json();
            if (res.ok) {
                setFormData({
                    id: data.id,
                    title: data.title,
                    subtitle: data.subtitle || '',
                    image: data.image || '',
                    link: data.link || '',
                    active: data.active,
                    order: data.order,
                });
            } else {
                toast.error('Banner não encontrado');
                router.push('/admin/banners');
            }
        } catch (error) {
            toast.error('Erro ao carregar banner');
        } finally {
            setFetching(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/banners', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                toast.success('Banner atualizado com sucesso');
                router.push('/admin/banners');
            } else {
                const data = await res.json();
                toast.error(data.error || 'Erro ao atualizar banner');
            }
        } catch (error) {
            toast.error('Erro na conexão com o servidor');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <Button variant="ghost" asChild>
                    <Link href="/admin/banners">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold tracking-tight">Editar Banner</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Conteúdo do Banner</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Título</Label>
                                <Input
                                    id="title"
                                    placeholder="Ex: Super Promoção de Verão"
                                    required
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subtitle">Subtítulo (Opcional)</Label>
                                <Input
                                    id="subtitle"
                                    placeholder="Ex: Até 50% de desconto em toda a loja"
                                    value={formData.subtitle}
                                    onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Mídia & Link</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FileUploader
                                label="Imagem do Banner"
                                value={formData.image}
                                onChange={url => setFormData({ ...formData, image: url })}
                            />
                            <div className="space-y-2">
                                <Label htmlFor="link">Link de Redirecionamento</Label>
                                <Input
                                    id="link"
                                    placeholder="/categoria/pelucias"
                                    value={formData.link}
                                    onChange={e => setFormData({ ...formData, link: e.target.value })}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Configurações</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Status do Banner</Label>
                                    <p className="text-xs text-muted-foreground">Exibir na página inicial</p>
                                </div>
                                <Switch
                                    checked={formData.active}
                                    onCheckedChange={checked => setFormData({ ...formData, active: checked })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="order">Ordem de Exibição</Label>
                                <Input
                                    id="order"
                                    type="number"
                                    value={formData.order}
                                    onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Prévia do Banner</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="relative aspect-[21/9] rounded-xl overflow-hidden border bg-muted flex items-center justify-center">
                            {formData.image ? (
                                <>
                                    <Image
                                        src={formData.image}
                                        alt="Preview"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-4 text-center">
                                        <h2 className="text-2xl font-bold">{formData.title || 'Título do Banner'}</h2>
                                        <p className="text-sm opacity-90">{formData.subtitle || 'Subtítulo do Banner'}</p>
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col items-center text-muted-foreground">
                                    <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                    <p>Insira uma URL de imagem para ver a prévia</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" onClick={() => router.back()}>
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Salvando...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                Salvar Alterações
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
}
