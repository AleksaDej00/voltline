import { useMemo, useState } from "react";
import { products } from "../data";
import ProductCard from "../components/ProductCard";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function Products() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const list = useMemo(() => {
    const filtered =  products.filter((p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase()));

      if (sortBy === 'low-high') {
        return [...filtered].sort((a, b) => a.price - b.price);
      } if (sortBy === 'high-low') {
        return [...filtered].sort((a, b) => b.price - a.price);
      } return filtered;
    },[category, query, sortBy]);
  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input type="search" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Sort by Price</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
        {categories.map((c) => (
          <button key={c} className={c === category ? "chip on" : "chip"} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <p className="muted">No products match. Try a different search or category.</p>
      )}
    </>
  );
}
