'use client';

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ProductCard from './product-card';

const categories = [
    { value: 'todos', label: 'Todos' },
    { value: 'pelucias', label: 'Pelúcias' },
    { value: 'papelaria', label: 'Papelaria' },
    { value: 'brinquedos', label: 'Brinquedos' },
    { value: 'acessorios', label: 'Acessórios' },
    { value: 'roupas', label: 'Roupas' },
];

interface Product {
    id: string;
    slug: string;
    name: string;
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

function ProductGridInner({ products }: { products: Product[] }) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const catParam = searchParams?.get('cat');
    const [showAll, setShowAll] = useState(false);

    const activeCategory = catParam && catParam !== '' ? catParam : 'todos';

    const filtered =
        activeCategory === 'todos'
            ? products
            : products.filter((p) => p.category === activeCategory);
    const displayed = showAll ? filtered : filtered.slice(0, 8);

    const handleCategoryChange = (value: string) => {
        setShowAll(false);
        if (value === 'todos') {
            router.push('/');
        } else {
            router.push(`/?cat=${value}`);
        }
    };

    return (
        <section className="container px-4 pb-16">
            <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold mb-1">Nossos Produtos</h2>
                <p className="text-muted-foreground text-sm">{filtered.length} produtos encontrados</p>
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide -mx-4 px-4">
                {categories.map((cat) => (
                    <button
                        key={cat.value}
                        onClick={() => handleCategoryChange(cat.value)}
                        className={`px-4 py-2 min-h-[40px] rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${activeCategory === cat.value
                            ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                            : 'bg-accent text-accent-foreground hover:bg-primary/10'
                            }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {displayed.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                    <p className="text-4xl">🐾</p>
                    <p className="font-semibold">Nenhum produto encontrado</p>
                    <p className="text-sm text-muted-foreground">Tente outra categoria ou volte em breve!</p>
                    <button
                        onClick={() => handleCategoryChange('todos')}
                        className="mt-2 text-sm text-primary font-semibold hover:underline"
                    >
                        Ver todos os produtos
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
                    {displayed.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            )}

            {!showAll && filtered.length > 8 && (
                <div className="text-center mt-10">
                    <button
                        onClick={() => setShowAll(true)}
                        className="bg-accent text-accent-foreground px-8 py-3 min-h-[44px] rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all hover:shadow-lg"
                    >
                        Ver Mais +{filtered.length - 8}
                    </button>
                </div>
            )}
        </section>
    );
}

export default function ProductGrid({ products }: { products: Product[] }) {
    return (
        <Suspense
            fallback={
                <section className="container px-4 pb-16">
                    <div className="mb-6 text-center">
                        <h2 className="text-2xl font-bold mb-1">Nossos Produtos</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="bg-accent animate-pulse rounded-xl aspect-square" />
                        ))}
                    </div>
                </section>
            }
        >
            <ProductGridInner products={products} />
        </Suspense>
    );
}
