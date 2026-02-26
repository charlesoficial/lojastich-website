'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X, Search, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { useCart } from '@/components/providers/cart-provider';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/?cat=pelucias', label: 'Pelúcias' },
    { href: '/?cat=papelaria', label: 'Papelaria' },
    { href: '/?cat=brinquedos', label: 'Brinquedos' },
    { href: '/?cat=acessorios', label: 'Acessórios' },
    { href: '/?cat=roupas', label: 'Roupas' },
];

export default function StoreHeader() {
    const { setIsOpen, totalItems } = useCart();
    const { theme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-primary text-primary-foreground text-center text-xs py-2 px-4 font-medium tracking-wide">
                🎉 FRETE GRÁTIS para todo o Brasil • Parcele em até 12x sem juros
            </div>

            <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
                <div className="max-w-screen-xl mx-auto flex items-center justify-between h-14 px-4">
                    {/* Left: Mobile Menu Toggle + Search (mobile) */}
                    <div className="flex items-center gap-1 md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Menu"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                        <button
                            onClick={() => setSearchOpen(true)}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Buscar"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Desktop Left: Search */}
                    <button
                        onClick={() => setSearchOpen(true)}
                        className="min-h-[44px] min-w-[44px] items-center justify-center text-muted-foreground hover:text-foreground transition-colors hidden md:flex"
                        aria-label="Buscar"
                    >
                        <Search className="w-5 h-5" />
                    </button>

                    {/* Logo — centered on mobile, left-ish on desktop */}
                    <Link href="/" className="flex items-center justify-center absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
                        <span className="text-xl font-bold gradient-text whitespace-nowrap">🐾 Loja Stitch</span>
                    </Link>

                    {/* Right Actions */}
                    <div className="flex items-center gap-1">
                        {/* Dark Mode Toggle */}
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Alternar tema"
                        >
                            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>

                        {/* Cart */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative"
                            aria-label="Carrinho"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {totalItems > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute top-1.5 right-1.5 bg-secondary text-secondary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                                >
                                    {totalItems > 9 ? '9+' : totalItems}
                                </motion.span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center justify-center gap-8 pb-3 text-sm">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-muted-foreground hover:text-primary transition-colors font-medium relative group py-1"
                        >
                            {link.label}
                            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full rounded-full" />
                        </Link>
                    ))}
                </nav>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 bg-card pt-[72px] px-4 overflow-y-auto md:hidden"
                    >
                        {/* Close overlay on outside tap */}
                        <button
                            className="absolute inset-0 w-full h-full cursor-default"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label="Fechar menu"
                        />
                        <nav className="relative flex flex-col gap-0 bg-card rounded-xl border border-border overflow-hidden shadow-lg">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="py-4 px-5 border-b border-border last:border-0 text-foreground font-medium hover:text-primary hover:bg-accent transition-colors text-base min-h-[50px] flex items-center"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search Overlay */}
            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-card/98 backdrop-blur-md flex flex-col items-center pt-24 px-4"
                    >
                        <button
                            onClick={() => setSearchOpen(false)}
                            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground"
                            aria-label="Fechar busca"
                        >
                            <X className="w-6 h-6" />
                        </button>
                        <h2 className="text-2xl font-bold mb-6">O que você procura?</h2>
                        <div className="w-full max-w-lg relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                                autoFocus
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Buscar produtos..."
                                className="w-full h-12 pl-12 pr-4 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-base"
                            />
                        </div>
                        {searchQuery.trim().length > 0 && (
                            <p className="mt-4 text-sm text-muted-foreground">
                                Pressione Enter para buscar por &ldquo;<strong>{searchQuery}</strong>&rdquo;
                            </p>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
