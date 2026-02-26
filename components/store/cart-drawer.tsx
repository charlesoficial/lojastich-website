'use client';

import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/components/providers/cart-provider';
import { formatPrice } from '@/lib/utils';

// WhatsApp number — update to the real store number
const WHATSAPP_NUMBER = '5511999999999';

function buildWhatsAppMessage(items: { name: string; quantity: number; price: number }[], subtotal: number): string {
    const lines = items.map((i) => `• ${i.quantity}x ${i.name} — ${formatPrice(i.price * i.quantity)}`);
    return encodeURIComponent(
        `Olá! Quero finalizar meu pedido:\n\n${lines.join('\n')}\n\n*Total: ${formatPrice(subtotal)}*\n\nPor favor, me ajude com o pagamento e envio! 😊`
    );
}

export default function CartDrawer() {
    const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal, totalItems, clearCart } = useCart();

    const handleCheckout = () => {
        if (items.length === 0) return;
        const msg = buildWhatsAppMessage(items, subtotal);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 z-50 w-full sm:w-96 bg-card border-l border-border flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <div className="flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                <h2 className="font-bold text-lg">Carrinho</h2>
                                {totalItems > 0 && (
                                    <span className="text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">
                                        {totalItems}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                {items.length > 0 && (
                                    <button
                                        onClick={clearCart}
                                        className="text-xs text-muted-foreground hover:text-destructive transition-colors px-2 py-1 rounded"
                                    >
                                        Limpar
                                    </button>
                                )}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:bg-accent rounded-lg transition-colors"
                                    aria-label="Fechar carrinho"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                                    <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center">
                                        <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <p className="font-medium">Seu carrinho está vazio</p>
                                    <p className="text-sm text-muted-foreground max-w-[200px]">
                                        Explore nossos produtos e encontre algo que você vai amar!
                                    </p>
                                    <Link
                                        href="/"
                                        onClick={() => setIsOpen(false)}
                                        className="text-sm text-primary font-semibold hover:underline"
                                    >
                                        Ver Produtos →
                                    </Link>
                                </div>
                            ) : (
                                <AnimatePresence initial={false}>
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="flex gap-3 bg-background rounded-xl p-3 border border-border"
                                        >
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-accent flex-shrink-0">
                                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium line-clamp-2 leading-tight mb-2">{item.name}</p>
                                                <div className="flex items-center justify-between gap-2">
                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="w-7 h-7 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                                                            aria-label="Diminuir quantidade"
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="w-7 h-7 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                                                            aria-label="Aumentar quantidade"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                    <div className="flex items-center gap-2 flex-shrink-0">
                                                        <span className="text-sm font-bold text-primary">
                                                            {formatPrice(item.price * item.quantity)}
                                                        </span>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                                                            aria-label={`Remover ${item.name}`}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-4 border-t border-border space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground text-sm">Subtotal</span>
                                    <span className="font-bold text-lg">{formatPrice(subtotal)}</span>
                                </div>
                                <p className="text-xs text-muted-foreground text-center">
                                    Frete grátis • Parcele em até 12x sem juros
                                </p>
                                <button
                                    onClick={handleCheckout}
                                    className="block w-full bg-green-600 text-white text-center font-semibold py-3.5 min-h-[52px] rounded-xl hover:bg-green-700 transition-all hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                    </svg>
                                    Finalizar via WhatsApp
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
