import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get("cat") as Category | null;
  const [selectedCategory, setSelectedCategory] = useState<Category>(catParam || "todos");
  const [showAll, setShowAll] = useState(false);

  const activeCategory = catParam || selectedCategory;
  const filtered = activeCategory === "todos"
    ? products
    : products.filter((p) => p.category === activeCategory);

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section className="container px-4 pb-16">
      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.value
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground hover:bg-primary/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {displayed.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      {!showAll && filtered.length > 8 && (
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAll(true)}
            className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Ver Mais +{filtered.length - 8}
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
