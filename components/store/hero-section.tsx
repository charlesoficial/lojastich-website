'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';

interface Banner {
    id: string;
    title: string;
    subtitle?: string | null;
    link?: string | null;
}

export default function HeroSection({ banners }: { banners: Banner[] }) {
    const activeBanner = banners[0];

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-background pt-8 pb-12">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-screen-xl mx-auto px-4 relative">
                {/* Announcement Banner */}
                {activeBanner && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-3 rounded-xl bg-primary/10 border border-primary/20 text-center"
                    >
                        <p className="text-sm font-medium text-primary">
                            🎉 {activeBanner.title} {activeBanner.subtitle && `— ${activeBanner.subtitle}`}
                        </p>
                    </motion.div>
                )}

                <div className="text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
                            <Star className="w-3 h-3 fill-primary" /> +10.000 clientes satisfeitos
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4"
                    >
                        A loja mais{' '}
                        <span className="gradient-text">fofa</span> do Brasil 🐾
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-muted-foreground text-base sm:text-lg mb-8 max-w-xl mx-auto"
                    >
                        Pelúcias gigantes, papelaria adorável, acessórios e muito mais. Entregamos amor em cada pacote!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-3"
                    >
                        <Link
                            href="/?cat=pelucias"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 min-h-[48px] rounded-full font-semibold text-sm hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                        >
                            Ver Pelúcias <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 min-h-[48px] rounded-full font-semibold text-sm hover:bg-accent transition-all"
                        >
                            Todos os Produtos
                        </Link>
                    </motion.div>
                </div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-10 text-sm text-muted-foreground"
                >
                    {[
                        { icon: Truck, text: 'Frete Grátis' },
                        { icon: Shield, text: 'Compra Protegida' },
                        { icon: RefreshCw, text: 'Troca Fácil' },
                    ].map(({ icon: Icon, text }) => (
                        <div key={text} className="flex items-center gap-2">
                            <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{text}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
