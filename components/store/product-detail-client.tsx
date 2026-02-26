'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Truck, Shield, ChevronLeft, Check } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/components/providers/cart-provider';
import { toast } from 'sonner';
import ProductCard from './product-card';

interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    details: string[];
    image: string;
    images: string[];
    originalPrice: number;
    salePrice: number;
    discount: number;
    rating: number;
    reviews: number;
    category: string;
    badge?: string | null;
    inStock: boolean;
    featured: boolean;
}

export default function ProductDetailClient({
    product,
    related,
}: {
    product: Product;
    related: Product[];
}) {
    const { addItem } = useCart();
    const [selectedImage, setSelectedImage] = useState(product.images[0] || product.image);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addItem({
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.salePrice,
                slug: product.slug,
            });
        }
        setAdded(true);
        toast.success(`${quantity}x ${product.name} adicionado ao carrinho! 🛒`);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <main className="max-w-screen-xl mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6 flex-wrap">
                <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
                    <ChevronLeft className="w-4 h-4" /> Início
                </Link>
                <span>/</span>
                <Link href={`/?cat=${product.category}`} className="hover:text-primary capitalize transition-colors">
                    {product.category}
                </Link>
                <span>/</span>
                <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {/* Images */}
                <div className="space-y-3">
                    <motion.div
                        key={selectedImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative aspect-square rounded-2xl overflow-hidden bg-accent"
                    >
                        <Image
                            src={selectedImage}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                        {product.discount > 0 && (
                            <span className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-sm font-bold px-3 py-1 rounded-full">
                                -{product.discount}%
                            </span>
                        )}
                    </motion.div>
                    {product.images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(img)}
                                    className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${selectedImage === img ? 'border-primary' : 'border-border hover:border-primary/50'
                                        }`}
                                    aria-label={`Ver imagem ${i + 1}`}
                                >
                                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="space-y-5">
                    {product.badge && (
                        <span className="inline-block bg-secondary/20 text-secondary text-xs font-bold px-3 py-1 rounded-full">
                            {product.badge}
                        </span>
                    )}

                    <h1 className="text-2xl md:text-3xl font-bold leading-tight">{product.name}</h1>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {product.rating} ({product.reviews} avaliações)
                        </span>
                    </div>

                    {/* Price */}
                    <div className="bg-accent/50 rounded-xl p-4">
                        <div className="flex items-baseline gap-3 flex-wrap">
                            <span className="text-3xl font-bold text-primary">{formatPrice(product.salePrice)}</span>
                            {product.originalPrice > product.salePrice && (
                                <span className="text-lg text-muted-foreground line-through">
                                    {formatPrice(product.originalPrice)}
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                            ou 12x de {formatPrice(product.salePrice / 12)} sem juros
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>

                    {/* Details */}
                    {product.details.length > 0 && (
                        <ul className="space-y-1.5">
                            {product.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    )}

                    {/* Quantity + Add to Cart — stacks on 320px */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <div className="flex items-center border border-border rounded-xl overflow-hidden self-start sm:self-auto">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-3 min-h-[48px] hover:bg-accent transition-colors text-lg font-medium"
                                aria-label="Diminuir quantidade"
                            >
                                −
                            </button>
                            <span className="px-4 py-3 font-semibold w-12 text-center">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-4 py-3 min-h-[48px] hover:bg-accent transition-colors text-lg font-medium"
                                aria-label="Aumentar quantidade"
                            >
                                +
                            </button>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            className={`flex-1 flex items-center justify-center gap-2 py-3.5 min-h-[52px] rounded-xl font-semibold transition-all ${added
                                ? 'bg-green-500 text-white'
                                : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {added ? (
                                <><Check className="w-5 h-5" /> Adicionado!</>
                            ) : (
                                <><ShoppingCart className="w-5 h-5" /> {product.inStock ? 'Comprar Agora' : 'Indisponível'}</>
                            )}
                        </motion.button>
                    </div>

                    {/* Trust */}
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                        <div className="flex items-center gap-1.5">
                            <Truck className="w-4 h-4 text-primary" /> Frete Grátis
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Shield className="w-4 h-4 text-primary" /> Compra Segura
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="mt-16">
                    <h2 className="text-xl font-bold mb-6">Você também pode gostar</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                        {related.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
