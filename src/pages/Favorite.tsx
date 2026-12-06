import { Link } from 'react-router-dom';
import { useFavorites } from '../favorites';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
    const { favorites } = useFavorites();
    
    return (
        <section className="wrap">
            <h1>Wishlist</h1>

            {favorites.length === 0 ? (
                <div>
                    <p>No favorite products yet.</p>
                    <Link to= "/products">Browse Products</Link>
                </div>
            )
        : (
            <div className="grid">
                {favorites.map((product) => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
        )
        } 

        </section>
    )
}