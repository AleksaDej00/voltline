import { Link, NavLink } from "react-router-dom";
import { useCart } from "../cart";
import { FaMoon, FaSun, FaBolt } from "react-icons/fa";
import { useFavorites } from "../favorites";

export default function Header({darkMode,setDarkMode} : { darkMode: boolean; setDarkMode: React.Dispatch<React.SetStateAction<boolean>>}) {
  const { count } = useCart();
  const  { count: favoritesCount } = useFavorites();
  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Link to="/" className="logo"><FaBolt className="logo-icon"/>Voltline</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/favorites">Wishlist ({favoritesCount})</NavLink>
          <NavLink to="/cart">Cart ({count})</NavLink>
        </nav>
        <button className="btn theme-btn" onClick={() => setDarkMode((d) => !d)} aria-label="toggle-dark-mode">{darkMode ? <FaSun /> : <FaMoon />}</button>
      </div>
    </header>
  );
}
