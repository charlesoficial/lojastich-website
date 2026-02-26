import { Construction } from 'lucide-react';

export default function MaintenancePage() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="text-center max-w-md">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Construction className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-3xl font-bold mb-3">Site em Manutenção</h1>
                <p className="text-muted-foreground mb-6">
                    Estamos realizando melhorias para você. Voltaremos em breve com novidades incríveis! 🐾
                </p>
                <p className="text-sm text-muted-foreground">
                    Dúvidas? Entre em contato:{' '}
                    <a href="https://wa.me/5511999999999" className="text-primary hover:underline">
                        WhatsApp
                    </a>
                </p>
            </div>
        </div>
    );
}
