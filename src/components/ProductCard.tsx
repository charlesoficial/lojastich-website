import { ArrowRight, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <div
      className="group bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in-up flex flex-col"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <Link to={`/produto/${product.slug}`} className="relative bg-accent aspect-square overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-3 right-3 bg-badge-discount text-badge-discount-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
          {product.discount}% OFF
        </span>
        {product.badge && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/produto/${product.slug}`}>
          <h3 className="font-semibold text-card-foreground text-sm leading-tight min-h-[2.5rem] hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(product.rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="mt-3 flex-1">
          <span className="text-sm text-price-old line-through">
            {formatPrice(product.originalPrice)}
          </span>
          <span className="block text-xl font-bold text-price-new">
            {formatPrice(product.salePrice)}
          </span>
          <span className="text-[10px] text-muted-foreground">
            ou 3x de {formatPrice(product.salePrice / 3)}
          </span>
        </div>

        <div className="flex gap-2 mt-4">
          <Link
            to={`/produto/${product.slug}`}
            className="flex-1 bg-primary text-primary-foreground font-semibold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            Ver Detalhes
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => addItem(product)}
            className="bg-accent text-accent-foreground p-2.5 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
