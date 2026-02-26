import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, formatPrice } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import StoreHeader from "@/components/StoreHeader";
import StoreFooter from "@/components/StoreFooter";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "details" | "reviews">("desc");

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <StoreHeader />
        <CartDrawer />
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <h1 className="text-2xl font-display font-bold">Produto não encontrado</h1>
          <Link to="/" className="text-primary hover:underline flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Voltar à loja
          </Link>
        </div>
        <StoreFooter />
      </div>
    );
  }

  const related = getRelatedProducts(product.id, product.category);
  const savings = product.originalPrice - product.salePrice;

  return (
    <div className="min-h-screen bg-background">
      <StoreHeader />
      <CartDrawer />

      {/* Breadcrumb */}
      <div className="container px-4 py-3">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Início</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/?cat=${product.category}`} className="hover:text-foreground transition-colors capitalize">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground truncate">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="container px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="bg-accent rounded-2xl overflow-hidden aspect-square relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full">
                {product.badge}
              </span>
            )}
            <span className="absolute top-4 right-4 bg-badge-discount text-badge-discount-foreground text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              {product.discount}% OFF
            </span>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} avaliações)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 bg-accent rounded-xl p-5">
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-price-old line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="bg-badge-discount text-badge-discount-foreground text-xs font-bold px-2 py-0.5 rounded">
                  -{product.discount}%
                </span>
              </div>
              <p className="text-3xl font-bold text-price-new mt-1">
                {formatPrice(product.salePrice)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                ou 3x de {formatPrice(product.salePrice / 3)} sem juros
              </p>
              <p className="text-xs text-primary font-medium mt-2">
                Você economiza {formatPrice(savings)}!
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-sm font-medium text-foreground">Quantidade:</span>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => addItem(product, quantity)}
                className="flex-1 bg-primary text-primary-foreground font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-lg"
              >
                <ShoppingCart className="w-5 h-5" />
                Adicionar ao Carrinho
              </button>
            </div>

            <button
              onClick={() => {
                addItem(product, quantity);
              }}
              className="mt-3 w-full bg-secondary text-secondary-foreground font-bold py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Comprar Agora
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: Truck, label: "Frete Grátis" },
                { icon: ShieldCheck, label: "Compra Segura" },
                { icon: RotateCcw, label: "Troca Grátis" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1 text-center">
                  <b.icon className="w-5 h-5 text-primary" />
                  <span className="text-[10px] text-muted-foreground font-medium">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex border-b border-border">
            {[
              { key: "desc", label: "Descrição" },
              { key: "details", label: "Detalhes" },
              { key: "reviews", label: `Avaliações (${product.reviews})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-6">
            {activeTab === "desc" && (
              <p className="text-muted-foreground leading-relaxed max-w-2xl">
                {product.description}
              </p>
            )}
            {activeTab === "details" && (
              <ul className="space-y-2 max-w-md">
                {product.details.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            )}
            {activeTab === "reviews" && (
              <div className="space-y-4 max-w-lg">
                {[
                  { name: "Maria S.", rating: 5, text: "Amei! Produto chegou super rápido e é muito fofo!" },
                  { name: "João P.", rating: 4, text: "Ótima qualidade, minha filha adorou o presente!" },
                  { name: "Ana C.", rating: 5, text: "Superou as expectativas! Recomendo demais!" },
                ].map((review, i) => (
                  <div key={i} className="bg-accent rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        {review.name[0]}
                      </div>
                      <span className="font-semibold text-sm">{review.name}</span>
                      <div className="flex gap-0.5 ml-auto">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            className={`w-3 h-3 ${j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-display font-bold mb-6">Produtos Relacionados</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      <StoreFooter />
    </div>
  );
};

export default ProductDetail;
