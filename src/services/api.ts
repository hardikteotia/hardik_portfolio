/**
 * Centralized API service. Currently uses mock data with simulated delays.
 * Replace the mock implementations with real axios calls when backend is ready.
 *
 * Usage: import { api } from '@/services/api';
 */

import { products, categories, type Product, type Category } from "@/data/products";

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

interface ProductFilters {
  category?: string;
  sort?: "price-asc" | "price-desc" | "rating" | "newest";
  search?: string;
  page?: number;
  pageSize?: number;
}

export const api = {
  // Products
  async getProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    await delay(400);
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    switch (filters.sort) {
      case "price-asc": filtered.sort((a, b) => a.price - b.price); break;
      case "price-desc": filtered.sort((a, b) => b.price - a.price); break;
      case "rating": filtered.sort((a, b) => b.rating - a.rating); break;
    }

    const page = filters.page || 1;
    const pageSize = filters.pageSize || 8;
    const start = (page - 1) * pageSize;

    return {
      data: filtered.slice(start, start + pageSize),
      total: filtered.length,
      page,
      pageSize,
    };
  },

  async getProduct(id: string): Promise<Product | undefined> {
    await delay(300);
    return products.find((p) => p.id === id);
  },

  async getCategories(): Promise<Category[]> {
    await delay(200);
    return categories;
  },

  async getFeaturedProducts(): Promise<Product[]> {
    await delay(300);
    return products.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
  },

  // Auth (mocked)
  async login(email: string, _password: string): Promise<{ token: string; user: { name: string; email: string } }> {
    await delay(500);
    if (email === "fail@test.com") throw new Error("Invalid credentials");
    return { token: "mock-jwt-token-xyz", user: { name: "John Doe", email } };
  },

  async register(_name: string, email: string, _password: string): Promise<{ token: string; user: { name: string; email: string } }> {
    await delay(500);
    return { token: "mock-jwt-token-xyz", user: { name: _name, email } };
  },

  // Orders (mocked)
  async getOrders(): Promise<any[]> {
    await delay(400);
    return [
      { id: "ORD-001", date: "2025-02-15", status: "Delivered", total: 349.98, items: 2 },
      { id: "ORD-002", date: "2025-02-10", status: "In Transit", total: 189.99, items: 1 },
      { id: "ORD-003", date: "2025-01-28", status: "Delivered", total: 529.97, items: 3 },
    ];
  },
};
