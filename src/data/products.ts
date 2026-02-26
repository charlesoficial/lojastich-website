import productCadernoFluffy from "@/assets/product-caderno-fluffy.png";
import productCadernoInteligente from "@/assets/product-caderno-inteligente.png";
import productPatins from "@/assets/product-patins.png";
import productKitFenzza from "@/assets/product-kit-fenzza.png";
import productPeluciaAngel from "@/assets/product-pelucia-angel.jpeg";
import productPeluciaStitch from "@/assets/product-pelucia-stitch.png";
import productMochila from "@/assets/product-mochila.png";
import productGarrafa from "@/assets/product-garrafa.png";
import productPijama from "@/assets/product-pijama.png";
import productCapinha from "@/assets/product-capinha.png";
import productLancheira from "@/assets/product-lancheira.png";
import productChinelo from "@/assets/product-chinelo.png";

export type Category = "todos" | "papelaria" | "brinquedos" | "acessorios" | "roupas" | "pelucias";

export interface Product {
  id: number;
  slug: string;
  name: string;
  image: string;
  images: string[];
  originalPrice: number;
  salePrice: number;
  discount: number;
  rating: number;
  reviews: number;
  category: Category;
  description: string;
  details: string[];
  inStock: boolean;
  badge?: string;
}

export const categories: { value: Category; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "pelucias", label: "Pelúcias" },
  { value: "papelaria", label: "Papelaria" },
  { value: "brinquedos", label: "Brinquedos" },
  { value: "acessorios", label: "Acessórios" },
  { value: "roupas", label: "Roupas" },
];

export const products: Product[] = [
  {
    id: 1,
    slug: "caderno-fluffy-stitch",
    name: "Caderno de Anotações Fluffy Stitch 80 Folhas",
    image: productCadernoFluffy.src,
    images: [productCadernoFluffy.src],
    originalPrice: 99.9,
    salePrice: 9.9,
    discount: 90,
    rating: 4.5,
    reviews: 128,
    category: "papelaria",
    description: "Caderno fofo e super macio com capa 3D do Stitch! Perfeito para anotações escolares ou diário pessoal. Com 80 folhas pautadas de alta qualidade.",
    details: ["80 folhas pautadas", "Capa 3D em pelúcia", "Espiral metálico", "Tamanho A5", "Material atóxico"],
    inStock: true,
    badge: "Mais Vendido",
  },
  {
    id: 2,
    slug: "caderno-inteligente-stitch",
    name: "Caderno Inteligente Stitch",
    image: productCadernoInteligente.src,
    images: [productCadernoInteligente.src],
    originalPrice: 79.9,
    salePrice: 9.9,
    discount: 88,
    rating: 4.2,
    reviews: 85,
    category: "papelaria",
    description: "O caderno que se adapta a você! Com sistema de discos, você pode adicionar, remover e reorganizar as folhas como quiser. Design exclusivo Stitch.",
    details: ["Sistema de discos", "Folhas removíveis", "Capa em polipropileno", "Inclui divisórias", "80 folhas iniciais"],
    inStock: true,
  },
  {
    id: 3,
    slug: "kit-patins-stitch",
    name: "Kit Patins 4 Rodas com Proteção Stitch 28 a 36",
    image: productPatins.src,
    images: [productPatins.src],
    originalPrice: 249.9,
    salePrice: 39.9,
    discount: 84,
    rating: 4.8,
    reviews: 234,
    category: "brinquedos",
    description: "Kit completo de patins com design do Stitch! Inclui patins ajustáveis, joelheiras, cotoveleiras e capacete. Diversão garantida com segurança.",
    details: ["Tamanho ajustável 28-36", "4 rodas de PVC", "Kit proteção completo", "Rolamentos ABEC-7", "Estrutura em alumínio"],
    inStock: true,
    badge: "Lançamento",
  },
  {
    id: 4,
    slug: "kit-completo-fenzza",
    name: "Kit Completo Stitch – Fenzza",
    image: productKitFenzza.src,
    images: [productKitFenzza.src],
    originalPrice: 129.9,
    salePrice: 9.9,
    discount: 92,
    rating: 4.6,
    reviews: 312,
    category: "acessorios",
    description: "Kit de maquiagem completo com tema Stitch da Fenzza! Inclui pincéis, paleta de sombras, base e muito mais. Presente perfeito!",
    details: ["12 pincéis profissionais", "Paleta de sombras 18 cores", "Base líquida", "Nécessaire temática", "Dermatologicamente testado"],
    inStock: true,
    badge: "Oferta Especial",
  },
  {
    id: 5,
    slug: "pelucia-gigante-angel",
    name: "Pelúcia Gigante Angel",
    image: productPeluciaAngel.src,
    images: [productPeluciaAngel.src],
    originalPrice: 149.9,
    salePrice: 29.9,
    discount: 80,
    rating: 4.9,
    reviews: 456,
    category: "pelucias",
    description: "Pelúcia gigante da Angel, a namorada do Stitch! Super macia e fofinha, perfeita para abraçar. Tamanho grande de 45cm.",
    details: ["Altura: 45cm", "Material: Poliéster", "Enchimento antialérgico", "Lavável à mão", "Certificado INMETRO"],
    inStock: true,
  },
  {
    id: 6,
    slug: "pelucia-gigante-stitch",
    name: "Pelúcia Gigante Stitch",
    image: productPeluciaStitch.src,
    images: [productPeluciaStitch.src],
    originalPrice: 149.9,
    salePrice: 29.9,
    discount: 80,
    rating: 4.9,
    reviews: 589,
    category: "pelucias",
    description: "A pelúcia do Stitch que todo fã precisa ter! Super macia, grande e perfeita para decoração ou para abraçar.",
    details: ["Altura: 45cm", "Material: Poliéster", "Enchimento antialérgico", "Lavável à mão", "Certificado INMETRO"],
    inStock: true,
    badge: "Mais Vendido",
  },
  {
    id: 7,
    slug: "mochila-stitch",
    name: "Mochila Escolar Stitch 3D",
    image: productMochila.src,
    images: [productMochila.src],
    originalPrice: 189.9,
    salePrice: 49.9,
    discount: 74,
    rating: 4.7,
    reviews: 198,
    category: "acessorios",
    description: "Mochila escolar com design 3D do Stitch! Espaçosa, resistente e super fofa. Perfeita para a volta às aulas.",
    details: ["Alças acolchoadas", "Compartimento para notebook", "Material impermeável", "Zíper reforçado", "Capacidade: 25L"],
    inStock: true,
    badge: "Novo",
  },
  {
    id: 8,
    slug: "garrafa-stitch",
    name: "Garrafa Térmica Stitch 500ml",
    image: productGarrafa.src,
    images: [productGarrafa.src],
    originalPrice: 69.9,
    salePrice: 19.9,
    discount: 72,
    rating: 4.4,
    reviews: 142,
    category: "acessorios",
    description: "Garrafa térmica com tema Stitch! Mantém bebidas geladas por até 12h e quentes por até 6h. Design exclusivo e resistente.",
    details: ["Capacidade: 500ml", "Aço inoxidável", "Livre de BPA", "Tampa à prova de vazamento", "Fácil de limpar"],
    inStock: true,
  },
  {
    id: 9,
    slug: "pijama-stitch",
    name: "Pijama Infantil Stitch Conjunto",
    image: productPijama.src,
    images: [productPijama.src],
    originalPrice: 119.9,
    salePrice: 34.9,
    discount: 71,
    rating: 4.6,
    reviews: 267,
    category: "roupas",
    description: "Conjunto de pijama infantil com estampa do Stitch! Tecido macio e confortável para noites aconchegantes. Inclui blusa e calça.",
    details: ["100% algodão", "Tamanhos: 2 a 14 anos", "Estampa sublimada", "Elástico confortável", "Lavável em máquina"],
    inStock: true,
  },
  {
    id: 10,
    slug: "capinha-stitch",
    name: "Capinha de Celular Stitch",
    image: productCapinha.src,
    images: [productCapinha.src],
    originalPrice: 49.9,
    salePrice: 14.9,
    discount: 70,
    rating: 4.3,
    reviews: 523,
    category: "acessorios",
    description: "Capinha de celular com design do Stitch! Proteção e estilo para o seu smartphone. Compatível com diversos modelos.",
    details: ["Silicone flexível", "Proteção anti-impacto", "Design 3D", "Bordas elevadas", "Compatível com carregamento wireless"],
    inStock: true,
  },
  {
    id: 11,
    slug: "lancheira-stitch",
    name: "Lancheira Térmica Stitch",
    image: productLancheira.src,
    images: [productLancheira.src],
    originalPrice: 89.9,
    salePrice: 24.9,
    discount: 72,
    rating: 4.5,
    reviews: 176,
    category: "acessorios",
    description: "Lancheira térmica com tema Stitch! Mantém alimentos frescos por horas. Perfeita para escola e passeios.",
    details: ["Isolamento térmico", "Alça ajustável", "Forro removível lavável", "Zíper duplo", "Capacidade: 5L"],
    inStock: true,
  },
  {
    id: 12,
    slug: "chinelo-stitch",
    name: "Chinelo Pantufa Stitch",
    image: productChinelo.src,
    images: [productChinelo.src],
    originalPrice: 79.9,
    salePrice: 22.9,
    discount: 71,
    rating: 4.8,
    reviews: 341,
    category: "roupas",
    description: "Chinelo pantufa super fofo do Stitch! Macio e quentinho para os seus pés. Design 3D adorável.",
    details: ["Solado antiderrapante", "Tamanhos: 28 a 42", "Material: Pelúcia", "Forro em algodão", "Lavável à mão"],
    inStock: true,
    badge: "Mais Vendido",
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getRelatedProducts = (productId: number, category: Category) =>
  products.filter((p) => p.id !== productId && p.category === category).slice(0, 4);

export const formatPrice = (price: number) =>
  price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
