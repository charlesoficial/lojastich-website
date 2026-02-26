'use client';

import { useEffect, useState } from 'react';
import { Save, Loader2, ToggleLeft, ToggleRight, Construction } from 'lucide-react';
import { toast } from 'sonner';

interface Settings {
    site_name: string;
    site_description: string;
    whatsapp: string;
    email: string;
    instagram: string;
    announcement_bar: string;
    maintenance_mode: string;
    free_shipping_threshold: string;
}

const defaultSettings: Settings = {
    site_name: 'Loja Stitch',
    site_description: 'A maior loja de produtos Stitch do Brasil',
    whatsapp: '5511999999999',
    email: 'contato@lojastitch.com.br',
    instagram: '@lojastitch',
    announcement_bar: '🎉 FRETE GRÁTIS para todo o Brasil • Parcele em até 12x sem juros',
    maintenance_mode: 'false',
    free_shipping_threshold: '0',
};

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState<Settings>(defaultSettings);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch('/api/settings')
            .then((r) => r.json())
            .then((data) => setSettings({ ...defaultSettings, ...data }))
            .catch(() => toast.error('Erro ao carregar configurações'))
            .finally(() => setLoading(false));
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (!res.ok) throw new Error();
            toast.success('Configurações salvas com sucesso!');
        } catch {
            toast.error('Erro ao salvar configurações');
        } finally {
            setSaving(false);
        }
    };

    const set = (key: keyof Settings, value: string) => setSettings((s) => ({ ...s, [key]: value }));
    const maintenance = settings.maintenance_mode === 'true';

    if (loading) {
        return <div className="flex items-center justify-center h-32">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>;
    }

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Configurações do Site</h1>
                <button onClick={handleSave} disabled={saving}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-all disabled:opacity-60">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Salvar
                </button>
            </div>

            {/* Maintenance Mode */}
            <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${maintenance ? 'bg-red-100 dark:bg-red-950/30' : 'bg-green-100 dark:bg-green-950/30'}`}>
                            <Construction className={`w-5 h-5 ${maintenance ? 'text-red-600' : 'text-green-600'}`} />
                        </div>
                        <div>
                            <p className="font-semibold">Modo Manutenção</p>
                            <p className="text-xs text-muted-foreground">
                                {maintenance ? '⚠️ Site oculto para visitantes' : 'Site acessível para todos'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => set('maintenance_mode', maintenance ? 'false' : 'true')}
                        className={`relative w-12 h-6 rounded-full transition-colors ${maintenance ? 'bg-red-500' : 'bg-green-500'}`}
                    >
                        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${maintenance ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                </div>
            </div>

            {/* Site Info */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Informações do Site</h2>
                {[
                    { label: 'Nome do Site', key: 'site_name' as keyof Settings },
                    { label: 'Descrição', key: 'site_description' as keyof Settings },
                    { label: 'Barra de Anúncio', key: 'announcement_bar' as keyof Settings },
                ].map(({ label, key }) => (
                    <div key={key} className="space-y-1.5">
                        <label className="text-sm font-medium">{label}</label>
                        <input value={settings[key]} onChange={(e) => set(key, e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                ))}
            </div>

            {/* Contact */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Contato e Redes Sociais</h2>
                {[
                    { label: 'WhatsApp (só números)', key: 'whatsapp' as keyof Settings },
                    { label: 'E-mail', key: 'email' as keyof Settings },
                    { label: 'Instagram', key: 'instagram' as keyof Settings },
                ].map(({ label, key }) => (
                    <div key={key} className="space-y-1.5">
                        <label className="text-sm font-medium">{label}</label>
                        <input value={settings[key]} onChange={(e) => set(key, e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    </div>
                ))}
            </div>
        </div>
    );
}
