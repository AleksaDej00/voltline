import { Link } from "react-router-dom";
import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const top = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  return (
    <>
      <section className="hero">
        <h1>Gear for people who build things.</h1>
        <p>Laptops, keyboards, displays and audio picked for long days in the editor.</p>
        <Link to="/products" className="btn">Shop all products</Link>
      </section>
      <h2>Top rated</h2>
      <div className="grid">{top.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}