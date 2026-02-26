'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, Shield, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import Image from 'next/image';

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Erro na resposta do servidor');
            }

            toast.success('Bem-vindo de volta! Acessando o painel...');

            // Artificial delay for smooth transition
            setTimeout(() => {
                router.replace('/admin');
                router.refresh();
            }, 800);

        } catch (err: any) {
            console.error('Login error:', err);
            toast.error(err.message || 'Falha na conexão com o servidor');
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0c] relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-[440px] z-10"
            >
                {/* Glass Card */}
                <div className="bg-card/40 border border-white/5 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 opacity-50 pointer-events-none" />

                    {/* Header */}
                    <div className="text-center mb-10 relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-inner group-hover:border-primary/30 transition-colors duration-500"
                        >
                            <Image
                                src="/favicon.ico"
                                alt="Logo"
                                width={60}
                                height={60}
                                className="drop-shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <h1 className="text-3xl font-black tracking-tight text-white mb-2">
                                Painel Admin
                            </h1>
                            <div className="flex items-center justify-center gap-2 text-muted-foreground/80 text-sm">
                                <Sparkles className="w-3.5 h-3.5 text-primary" />
                                <span>Acesso restrito a administradores</span>
                            </div>
                        </motion.div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 relative">
                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 ml-1" htmlFor="email">
                                Identificação
                            </label>
                            <div className="relative group/input">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/input:text-primary transition-colors" />
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="admin@peluciasite.com"
                                    className="w-full pl-12 pr-4 py-4 rounded-[1.25rem] border border-white/5 bg-white/5 text-white placeholder:text-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/[0.08] focus:border-primary/20 transition-all text-base"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 ml-1" htmlFor="password">
                                Senha de Segurança
                            </label>
                            <div className="relative group/input">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/input:text-primary transition-colors" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-4 rounded-[1.25rem] border border-white/5 bg-white/5 text-white placeholder:text-muted-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-white/[0.08] focus:border-primary/20 transition-all text-base"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-white transition-colors p-1"
                                    aria-label={showPassword ? "Esconder senha" : "Mostrar senha"}
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={loading}
                            className="w-full group/btn relative overflow-hidden bg-primary text-primary-foreground h-16 rounded-[1.25rem] font-bold text-lg shadow-[0_0_30px_-5px_rgba(var(--primary-rgb),0.5)] hover:shadow-[0_0_40px_-5px_rgba(var(--primary-rgb),0.6)] transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            <AnimatePresence mode="wait">
                                {loading ? (
                                    <motion.span
                                        key="loading"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <Loader2 className="w-6 h-6 animate-spin" />
                                        <span>Autenticando...</span>
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="default"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        Entrar no Painel
                                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </form>

                    {/* Footer Info */}
                    <p className="mt-10 text-center text-xs text-muted-foreground/40 font-medium tracking-wide">
                        &copy; 2024 Pelúcia Site • Secure System
                    </p>
                </div>

                {/* Outside Links */}
                <div className="mt-8 text-center flex items-center justify-center gap-6">
                    <button
                        onClick={() => router.push('/')}
                        className="text-muted-foreground/60 hover:text-primary transition-colors text-sm font-semibold flex items-center gap-2"
                    >
                        Voltar para a Loja
                    </button>
                    <div className="w-1 h-1 bg-white/10 rounded-full" />
                    <span className="text-muted-foreground/40 text-xs italic">v.2.0.1</span>
                </div>
            </motion.div>
        </div>
    );
}
