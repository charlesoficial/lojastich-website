'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/components/providers/cart-provider';
import { toast } from 'sonner';

interface Product {
    id: string;
    slug: string;
    name: string;
    image: string;
    originalPrice: number;
    salePrice: number;
    discount: number;
    rating: number;
    reviews: number;
    badge?: string | null;
    inStock: boolean;
    featured: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
    const { addItem } = useCart();
    const [wished, setWished] = useState(false);
    const [adding, setAdding] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!product.inStock || adding) return;

        setAdding(true);
        addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.salePrice,
            slug: product.slug,
        });
        toast.success('Adicionado ao carrinho! 🛒');
        setTimeout(() => setAdding(false), 1500);
    };

    return (
        <Link href={`/produto/${product.slug}`} className="block group">
            <div className="bg-card border border-border rounded-xl overflow-hidden card-hover h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-accent/50 flex-shrink-0">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />

                    {/* Badge */}
                    {product.badge && (
                        <span className="absolute top-2 left-2 bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
                            {product.badge}
                        </span>
                    )}

                    {/* Discount */}
                    {product.discount > 0 && (
                        <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
                            -{product.discount}%
                        </span>
                    )}

                    {/* Wishlist — always visible */}
                    <button
                        onClick={(e) => { e.preventDefault(); setWished(!wished); }}
                        className="absolute bottom-2 left-2 p-2 rounded-full bg-card/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform z-10"
                        aria-label={wished ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                    >
                        <Heart className={`w-4 h-4 ${wished ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                    </button>

                    {/* Quick Add — always visible (not hover-only for touch support) */}
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddToCart}
                        disabled={!product.inStock || adding}
                        className={`absolute bottom-2 right-2 p-2 rounded-full shadow-md z-10 transition-all ${product.inStock
                                ? adding
                                    ? 'bg-green-500 text-white'
                                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                                : 'bg-muted text-muted-foreground cursor-not-allowed'
                            }`}
                        aria-label={product.inStock ? 'Adicionar ao carrinho' : 'Indisponível'}
                    >
                        <ShoppingCart className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1">
                    <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-1.5 group-hover:text-primary transition-colors flex-1">
                        {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                        <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-3 h-3 ${i < Math.floor(product.rating)
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'text-muted-foreground/30'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-base font-bold text-primary">
                            {formatPrice(product.salePrice)}
                        </span>
                        {product.originalPrice > product.salePrice && (
                            <span className="text-xs text-muted-foreground line-through">
                                {formatPrice(product.originalPrice)}
                            </span>
                        )}
                    </div>

                    {!product.inStock && (
                        <p className="text-[10px] text-destructive font-medium mt-1">Indisponível</p>
                    )}
                </div>
            </div>
        </Link>
    );
}
