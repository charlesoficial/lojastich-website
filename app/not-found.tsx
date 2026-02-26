import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="text-center">
                <p className="text-8xl font-bold gradient-text mb-4">404</p>
                <h1 className="text-2xl font-bold mb-3">Página não encontrada</h1>
                <p className="text-muted-foreground mb-8">
                    Ops! A página que você procura não existe. Que tal explorar nossa loja?
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all"
                >
                    <Home className="w-4 h-4" /> Voltar ao Início
                </Link>
            </div>
        </div>
    );
}
