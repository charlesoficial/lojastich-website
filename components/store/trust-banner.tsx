'use client';

import { Truck, Lock, RefreshCw, CreditCard, Star, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const trustItems = [
    { icon: Truck, label: 'Frete Grátis', desc: 'Para todo o Brasil' },
    { icon: Lock, label: 'Compra Segura', desc: 'Pagamento protegido' },
    { icon: RefreshCw, label: 'Troca Fácil', desc: 'Em até 30 dias' },
    { icon: CreditCard, label: '12x sem juros', desc: 'No cartão de crédito' },
    { icon: Star, label: '4.9 Estrelas', desc: '+10.000 avaliações' },
    { icon: Headphones, label: 'Suporte 7/7', desc: 'Atendimento dedicado' },
];

export default function TrustBanner() {
    return (
        <section className="bg-card border-y border-border py-6 my-4 overflow-hidden">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {trustItems.map(({ icon: Icon, label, desc }, i) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="flex flex-col items-center text-center gap-1 py-2"
                        >
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-1.5">
                                <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <p className="text-xs font-semibold leading-tight">{label}</p>
                            <p className="text-[10px] text-muted-foreground leading-tight">{desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
