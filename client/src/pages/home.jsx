import { Link } from "wouter";
import { ArrowRight, Leaf, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/use-page-title";

const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "All produce is grown using sustainable, organic farming practices with no harmful chemicals.",
  },
  {
    icon: Truck,
    title: "Farm to Table",
    description: "Produce goes directly from the farm to your kitchen, ensuring maximum freshness and quality.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "Every farmer is verified and every product meets our strict quality and safety standards.",
  },
];

export default function Home() {
  usePageTitle("FarmConnect - Farm Fresh Marketplace", "Fresh produce directly from local farmers to your table. Browse farmers and shop fresh organic produce.");
  return (
    <div className="flex flex-col min-h-full">
      <section className="relative w-full overflow-hidden" style={{ minHeight: "420px" }}>
        <img
          src="/images/hero-farm.png"
          alt="Beautiful farmland landscape"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="img-hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="relative z-10 flex flex-col items-start justify-center px-6 md:px-12 py-16 md:py-24 max-w-2xl" style={{ minHeight: "420px" }}>
          <h1
            className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
            data-testid="text-hero-title"
          >
            Fresh From the Farm,<br />Straight to You
          </h1>
          <p className="text-base md:text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
            FarmConnect bridges the gap between local farmers and customers.
            Browse our network of trusted farmers and discover fresh, organic produce at fair prices.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/farmers">
              <Button size="lg" className="bg-primary border-primary-border text-primary-foreground" data-testid="button-explore-farmers">
                Explore Farmers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/customers">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/30" data-testid="button-browse-produce">
                Browse Produce
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3" data-testid="text-why-title">
            Why Choose FarmConnect?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We make it easy to support local agriculture and enjoy the freshest produce available.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title} className="hover-elevate">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2" data-testid={`text-feature-${feature.title.toLowerCase().replace(/\s/g, "-")}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 py-12 bg-muted/50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "50+", label: "Local Farmers" },
            { value: "200+", label: "Fresh Products" },
            { value: "1,000+", label: "Happy Customers" },
            { value: "100%", label: "Organic" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-bold text-primary" data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-6 md:px-12 py-8 border-t mt-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">FarmConnect &copy; {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="hover:text-foreground transition-colors" data-testid="link-footer-contact">Contact</Link>
            <Link href="/farmers" className="hover:text-foreground transition-colors" data-testid="link-footer-farmers">Farmers</Link>
            <Link href="/customers" className="hover:text-foreground transition-colors" data-testid="link-footer-produce">Produce</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
