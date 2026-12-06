import { Link, useParams } from "react-router-dom";
import { products } from "../data";
import { useCart } from "../cart";
import Rating from "../components/Rating";
import NotFound from "./NotFound";
import { toast } from "react-toastify"; 

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { add } = useCart();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <NotFound />;
  const handleAddToCart = () => {add(product); toast.success(`${product.name} added to cart`);};
  return (
    <>
      <Link to="/products" className="muted">← Back to products</Link>
      <div className="detail">
        <div className="pic big" style={{ background: product.color }}>{product.emoji}</div>
        <div>
          <h1>{product.name}</h1>
          <p className="muted">Category: {product.category}</p>
          <Rating value={product.rating} />
          <p>{product.description}</p>
          <p className="price">${product.price}</p>
          <button className="btn" onClick={handleAddToCart}>Add to cart</button>
        </div>
      </div>
    </>
  );
}
