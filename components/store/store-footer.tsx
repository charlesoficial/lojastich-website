'use client';

import Link from 'next/link';
import { Heart, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function StoreFooter() {
    return (
        <footer className="bg-card border-t border-border mt-12">
            <div className="max-w-screen-xl mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Brand — spans 2 cols on mobile, 1 on md+ */}
                    <div className="col-span-2 md:col-span-1">
                        <h3 className="text-lg font-bold gradient-text mb-3">🐾 Loja Stitch</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            A maior loja de produtos Stitch do Brasil. Pelúcias, papelaria, acessórios e muito mais!
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a
                                href="https://wa.me/5511999999999"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold text-sm mb-3">Categorias</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {[
                                { label: 'Pelúcias', cat: 'pelucias' },
                                { label: 'Papelaria', cat: 'papelaria' },
                                { label: 'Brinquedos', cat: 'brinquedos' },
                                { label: 'Acessórios', cat: 'acessorios' },
                                { label: 'Roupas', cat: 'roupas' },
                            ].map((item) => (
                                <li key={item.cat}>
                                    <Link
                                        href={`/?cat=${item.cat}`}
                                        className="hover:text-primary transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h4 className="font-semibold text-sm mb-3">Informações</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {[
                                { label: 'Sobre Nós', href: '#' },
                                { label: 'Privacidade', href: '#' },
                                { label: 'Termos de Uso', href: '#' },
                                { label: 'Trocas e Devoluções', href: '#' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="hover:text-primary transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-sm mb-3">Atendimento</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Seg–Sex: 9h às 18h</li>
                            <li>
                                <a href="https://wa.me/5511999999999" className="hover:text-primary transition-colors">
                                    WhatsApp: (11) 99999-9999
                                </a>
                            </li>
                            <li>
                                <a href="mailto:contato@lojastitch.com.br" className="hover:text-primary transition-colors break-all">
                                    contato@lojastitch.com.br
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} Loja Stitch. Todos os direitos reservados.</p>
                    <p className="flex items-center gap-1">
                        Feito com <Heart className="w-3 h-3 text-red-500 fill-red-500" /> no Brasil
                    </p>
                </div>
            </div>
        </footer>
    );
}
