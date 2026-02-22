import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-serif text-xl font-bold">LUXE<span className="text-primary">.</span></h3>
            <p className="text-sm text-muted-foreground">
              Curated products for modern living. Quality, style, and sustainability.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/products" className="hover:text-foreground transition-colors">All Products</Link>
              <Link to="/products?category=electronics" className="hover:text-foreground transition-colors">Electronics</Link>
              <Link to="/products?category=clothing" className="hover:text-foreground transition-colors">Clothing</Link>
            </nav>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">Company</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="cursor-default">About Us</span>
              <span className="cursor-default">Contact</span>
              <span className="cursor-default">Careers</span>
            </nav>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">Support</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="cursor-default">FAQ</span>
              <span className="cursor-default">Shipping</span>
              <span className="cursor-default">Returns</span>
            </nav>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} LUXE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
