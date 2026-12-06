import { Link } from "react-router-dom";
import type { Product } from "../types";
import Rating from "./Rating";
import { useCart } from "../cart";
import {FaHeart, FaRegHeart} from "react-icons/fa";
import { useFavorites } from "../favorites";
import { toast } from "react-toastify";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const {toggleFavorite, isFavorite} = useFavorites();
  const handleAddToCart = () => {add(product); toast.success(`${product.name} added to cart!`);};
  const handleFavorite = () => {
    const alreadyFavorite=isFavorite(product.id); 
    toggleFavorite(product); 
    toast(alreadyFavorite 
      ? `💔 ${product.name} removed from favorites` 
      : `❤️ ${product.name} added to favorites`)}
  return (
    <article className="card">
      <button className={`favorite-btn ${isFavorite(product.id) ? "active" : ""}`} onClick={handleFavorite}>{isFavorite(product.id) ? <FaHeart /> : <FaRegHeart /> }</button>
      <Link to={`/products/${product.id}`}>
        <div className="pic" style={{ background: product.color }}>{product.emoji}</div>
        <h3>{product.name}</h3>
      </Link>
      <Rating value={product.rating} />
      <div className="row">
        <strong>${product.price}</strong>
        <button className="btn" onClick={handleAddToCart}>Add to cart</button>
      </div>
    </article>
  );
}

