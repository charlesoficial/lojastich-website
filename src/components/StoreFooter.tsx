import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import stitchLogo from "@/assets/stitch-logo.png";

const StoreFooter = () => (
  <footer className="bg-foreground text-background">
    <div className="container px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <img src={stitchLogo.src} alt="Loja Stitch" className="h-10 mb-4 brightness-200" />
          <p className="text-sm opacity-70 leading-relaxed">
            A maior loja temática do Stitch do Brasil. Produtos oficiais com os melhores preços.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-display font-bold mb-4">Institucional</h4>
          <nav className="flex flex-col gap-2 text-sm opacity-70">
            <Link to="/" className="hover:opacity-100 transition-opacity">Sobre Nós</Link>
            <Link to="/" className="hover:opacity-100 transition-opacity">Política de Privacidade</Link>
            <Link to="/" className="hover:opacity-100 transition-opacity">Termos de Uso</Link>
            <Link to="/" className="hover:opacity-100 transition-opacity">Trocas e Devoluções</Link>
          </nav>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-display font-bold mb-4">Categorias</h4>
          <nav className="flex flex-col gap-2 text-sm opacity-70">
            <Link to="/?cat=pelucias" className="hover:opacity-100 transition-opacity">Pelúcias</Link>
            <Link to="/?cat=papelaria" className="hover:opacity-100 transition-opacity">Papelaria</Link>
            <Link to="/?cat=brinquedos" className="hover:opacity-100 transition-opacity">Brinquedos</Link>
            <Link to="/?cat=acessorios" className="hover:opacity-100 transition-opacity">Acessórios</Link>
            <Link to="/?cat=roupas" className="hover:opacity-100 transition-opacity">Roupas</Link>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-bold mb-4">Contato</h4>
          <div className="flex flex-col gap-3 text-sm opacity-70">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> contato@lojastitchoficial.com
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> (11) 99999-9999
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> São Paulo, SP
            </span>
            <div className="flex gap-3 mt-2">
              <a href="#" className="hover:opacity-100 transition-opacity">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-background/20 mt-10 pt-6 text-center text-xs opacity-50">
        © 2026 Loja Stitch Oficial. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default StoreFooter;
