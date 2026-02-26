import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import stitchLogo from "@/assets/stitch-logo.png";
import { useCart } from "@/contexts/CartContext";

const StoreHeader = () => {
  const { setIsOpen, totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-2 font-medium tracking-wide">
        🎉 FRETE GRÁTIS para todo o Brasil • Parcele em até 12x sem juros
      </div>

      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between h-14 px-4">
          {/* Mobile Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors md:hidden"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden md:flex"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center justify-center">
            <img src={stitchLogo.src} alt="Loja Stitch Oficial" className="h-9 object-contain" />
          </Link>

          {/* Cart */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors relative"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-secondary text-secondary-foreground text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse-soft">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center justify-center gap-8 pb-3 text-sm">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Início
          </Link>
          <Link to="/?cat=pelucias" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Pelúcias
          </Link>
          <Link to="/?cat=papelaria" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Papelaria
          </Link>
          <Link to="/?cat=brinquedos" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Brinquedos
          </Link>
          <Link to="/?cat=acessorios" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Acessórios
          </Link>
          <Link to="/?cat=roupas" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
            Roupas
          </Link>
        </nav>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-card pt-28 px-6 md:hidden animate-fade-in-up" style={{ animationDuration: "0.2s" }}>
          <nav className="flex flex-col gap-4 text-lg">
            {[
              { to: "/", label: "Início" },
              { to: "/?cat=pelucias", label: "Pelúcias" },
              { to: "/?cat=papelaria", label: "Papelaria" },
              { to: "/?cat=brinquedos", label: "Brinquedos" },
              { to: "/?cat=acessorios", label: "Acessórios" },
              { to: "/?cat=roupas", label: "Roupas" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-border text-foreground font-display font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-card/98 backdrop-blur-md flex flex-col items-center pt-32 px-4">
          <button
            onClick={() => setSearchOpen(false)}
            className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-display font-bold mb-6">O que você procura?</h2>
          <div className="w-full max-w-lg relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produtos..."
              className="w-full h-12 pl-12 pr-4 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default StoreHeader;
