"use client";
import { useMemo, useState } from "react";
import { Search} from "lucide-react";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { PageHero } from "@/components/ui/page-hero";
export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All products");
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "All products" || p.category === category) &&
          `${p.name} ${p.summary} ${p.category}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [query, category]
  );
  return (
    <>
      <PageHero
        eyebrow="PRODUCT CATALOGUE"
        title="Electrical products, engineered around your project."
        description="Explore our product range. Product configurations, dimensions and technical ratings are confirmed during project review."
      />
      <section className="section-pad">
        <div className="container">
          <div className="catalogue-tools">
            <label className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
              />
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All products</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <span className="results-count">{filtered.length} products</span>
          </div>
          {filtered.length ? (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No products match your search. Try another term or category.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
