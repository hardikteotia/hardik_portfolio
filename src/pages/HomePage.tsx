import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { api } from "@/services/api";
import type { Product, Category } from "@/data/products";
import ProductSkeleton from "@/components/ProductSkeleton";

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getFeaturedProducts(), api.getCategories()]).then(([f, c]) => {
      setFeatured(f);
      setCats(c);
      setLoading(false);
    });
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="container mx-auto flex flex-col items-center gap-8 px-4 py-20 text-center md:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              New Collection 2025
            </span>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-secondary-foreground md:text-6xl lg:text-7xl">
              Elevate Your <span className="text-primary">Everyday</span> Style
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Discover curated products that blend quality craftsmanship with modern design. Free shipping on orders over $100.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/products">
                <Button size="lg" className="gap-2">Shop Now <ArrowRight className="h-4 w-4" /></Button>
              </Link>
              <Link to="/products?category=clothing">
                <Button size="lg" variant="outline">Browse Clothing</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
            { icon: Shield, title: "Secure Payment", desc: "100% protected" },
            { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 text-center sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold text-foreground">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {cats.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link to={`/products?category=${cat.slug}`} className="group relative block overflow-hidden rounded-lg aspect-[3/4]">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                  <p className="text-xs text-white/70">{cat.productCount} products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-foreground">Bestsellers</h2>
            <Link to="/products" className="text-sm font-medium text-primary hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
              : featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="bg-primary">
        <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">End of Season Sale</h2>
          <p className="text-lg text-primary-foreground/80">Up to 40% off on selected items. Limited time only.</p>
          <Link to="/products">
            <Button size="lg" variant="secondary" className="mt-2">Shop the Sale</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
