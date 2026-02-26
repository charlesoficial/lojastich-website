import { Truck, ShieldCheck, CreditCard, RotateCcw } from "lucide-react";

const features = [
  { icon: Truck, title: "Frete Grátis", desc: "Para todo o Brasil" },
  { icon: ShieldCheck, title: "Compra Segura", desc: "Site 100% protegido" },
  { icon: CreditCard, title: "Até 12x", desc: "Sem juros no cartão" },
  { icon: RotateCcw, title: "Troca Grátis", desc: "Até 30 dias" },
];

const TrustBanner = () => (
  <section className="container px-4 py-10">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {features.map((f) => (
        <div key={f.title} className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
            <f.icon className="w-5 h-5 text-primary" />
          </div>
          <span className="font-semibold text-sm text-foreground">{f.title}</span>
          <span className="text-xs text-muted-foreground">{f.desc}</span>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBanner;
