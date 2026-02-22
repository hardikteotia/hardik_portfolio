import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "@/services/api";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ProductSkeleton from "@/components/ProductSkeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/data/products";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category") || "";
  const sort = (searchParams.get("sort") || "") as any;
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = 8;

  useEffect(() => {
    setLoading(true);
    api.getProducts({ category: category || undefined, sort: sort || undefined, page, pageSize }).then((res) => {
      setProducts(res.data);
      setTotal(res.total);
      setLoading(false);
    });
  }, [category, sort, page]);

  const totalPages = Math.ceil(total / pageSize);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== "page") params.delete("page");
    setSearchParams(params);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold text-foreground">
        {category ? categories.find((c) => c.slug === category)?.name || "Products" : "All Products"}
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">{total} products found</p>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <Select value={category} onValueChange={(v) => updateParam("category", v === "all" ? "" : v)}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (<SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>))}
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => updateParam("sort", v === "default" ? "" : v)}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Top Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
        {loading
          ? Array.from({ length: pageSize }).map((_, i) => <ProductSkeleton key={i} />)
          : products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {!loading && products.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">No products found.</div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <Button
              key={i}
              size="sm"
              variant={page === i + 1 ? "default" : "outline"}
              onClick={() => updateParam("page", String(i + 1))}
            >
              {i + 1}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
