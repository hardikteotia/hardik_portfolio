/**
 * Mock product data structured to mirror a real API response.
 * Each product follows a consistent schema so swapping to a real backend is seamless.
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  { id: "1", name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80", productCount: 12 },
  { id: "2", name: "Clothing", slug: "clothing", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80", productCount: 18 },
  { id: "3", name: "Home & Living", slug: "home-living", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80", productCount: 9 },
  { id: "4", name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80", productCount: 15 },
];

export const products: Product[] = [
  {
    id: "1", name: "Wireless Noise-Cancelling Headphones", description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for music lovers and professionals.", price: 299.99, originalPrice: 399.99, category: "electronics",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80"],
    rating: 4.8, reviewCount: 234, inStock: true, tags: ["bestseller", "sale"],
  },
  {
    id: "2", name: "Minimalist Leather Watch", description: "Elegant timepiece with genuine Italian leather strap and Swiss movement. A timeless accessory for any occasion.", price: 189.99, category: "accessories",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80"],
    rating: 4.6, reviewCount: 128, inStock: true, tags: ["new"],
  },
  {
    id: "3", name: "Premium Cotton T-Shirt", description: "Ultra-soft 100% organic cotton t-shirt with a modern relaxed fit. Available in multiple colors.", price: 49.99, originalPrice: 69.99, category: "clothing",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"],
    rating: 4.4, reviewCount: 89, inStock: true, tags: ["sale"],
  },
  {
    id: "4", name: "Smart Home Speaker", description: "Voice-controlled smart speaker with premium 360° sound, built-in assistant, and smart home integration.", price: 149.99, category: "electronics",
    images: ["https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&q=80"],
    rating: 4.5, reviewCount: 312, inStock: true, tags: ["bestseller"],
  },
  {
    id: "5", name: "Ceramic Vase Set", description: "Handcrafted ceramic vase set of 3 in earthy tones. Perfect for modern minimalist interiors.", price: 79.99, category: "home-living",
    images: ["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80"],
    rating: 4.7, reviewCount: 56, inStock: true, tags: ["new"],
  },
  {
    id: "6", name: "Running Sneakers", description: "Lightweight performance running shoes with responsive cushioning and breathable mesh upper.", price: 129.99, originalPrice: 159.99, category: "clothing",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"],
    rating: 4.3, reviewCount: 198, inStock: true, tags: ["sale"],
  },
  {
    id: "7", name: "Portable Bluetooth Speaker", description: "Waterproof portable speaker with 20-hour battery and deep bass. Take your music anywhere.", price: 89.99, category: "electronics",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"],
    rating: 4.4, reviewCount: 167, inStock: true, tags: [],
  },
  {
    id: "8", name: "Linen Throw Blanket", description: "Luxuriously soft stonewashed linen throw in neutral tones. Adds warmth and texture to any room.", price: 119.99, category: "home-living",
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"],
    rating: 4.9, reviewCount: 43, inStock: true, tags: ["bestseller"],
  },
  {
    id: "9", name: "Sunglasses - Aviator", description: "Classic aviator sunglasses with polarized lenses and lightweight titanium frame.", price: 159.99, category: "accessories",
    images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80"],
    rating: 4.5, reviewCount: 91, inStock: true, tags: [],
  },
  {
    id: "10", name: "Mechanical Keyboard", description: "Premium mechanical keyboard with hot-swappable switches, RGB backlighting, and aluminum frame.", price: 179.99, originalPrice: 219.99, category: "electronics",
    images: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80"],
    rating: 4.7, reviewCount: 276, inStock: true, tags: ["sale", "bestseller"],
  },
  {
    id: "11", name: "Canvas Tote Bag", description: "Heavy-duty organic canvas tote with leather handles. Spacious and eco-friendly.", price: 39.99, category: "accessories",
    images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80"],
    rating: 4.2, reviewCount: 64, inStock: true, tags: [],
  },
  {
    id: "12", name: "Denim Jacket", description: "Classic denim jacket with a modern slim fit. Versatile layering piece for any season.", price: 99.99, category: "clothing",
    images: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80"],
    rating: 4.6, reviewCount: 112, inStock: true, tags: ["new"],
  },
];
