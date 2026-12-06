import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="muted">That page doesn’t exist or the product was removed.</p>
      <Link to="/" className="btn">Go to homepage</Link>
    </>
  );
}
