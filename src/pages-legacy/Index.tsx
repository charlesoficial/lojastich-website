import StoreHeader from "@/components/StoreHeader";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import TrustBanner from "@/components/TrustBanner";
import StoreFooter from "@/components/StoreFooter";
import CartDrawer from "@/components/CartDrawer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <StoreHeader />
      <CartDrawer />
      <HeroSection />
      <TrustBanner />
      <ProductGrid />
      <StoreFooter />
    </div>
  );
};

export default Index;
