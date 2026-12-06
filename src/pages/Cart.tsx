import { Link } from "react-router-dom";
import { useCart } from "../cart";

export default function Cart() {
  const { items, total, setQty, remove } = useCart();
  if (!items.length)
    return (
      <>
        <h1>Your cart</h1>
        <p className="muted">Your cart is empty.</p>
        <Link to="/products" className="btn">Browse products</Link>
      </>
    );
  return (
    <>
      <h1>Your cart</h1>
      {items.map(({ product, quantity }) => (
        <div className="line" key={product.id}>
          <div className="thumb" style={{ background: product.color }}>{product.emoji}</div>
          <div className="grow">
            <Link to={`/products/${product.id}`}>{product.name}</Link>
            <div className="muted">{product.name} x{quantity} = ${product.price * quantity}</div>
          </div>
          <div className="qty">
            <button aria-label="Decrease quantity" onClick={() => setQty(product.id, quantity - 1)}>−</button>
            <span>{quantity}</span>
            <button aria-label="Increase quantity" onClick={() => setQty(product.id, quantity + 1)}>+</button>
          </div>
          <button className="link" onClick={() => remove(product.id)}>Remove</button>
        </div>
      ))}
      <p className="total">Total = ${total}</p>
    </>
  );
}
