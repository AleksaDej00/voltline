import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import type { Product } from "./types";

type Action = | {type: "toggle"; product: Product};
function reducer(state: Product[], a: Action) : Product[] {
    switch(a.type) {
        case "toggle": {
            const exists = state.some((p) => p.id === a.product.id);
            return exists 
            ? state.filter((p) => p.id !== a.product.id)
            : [...state, a.product]
        }
    }
}

interface FavoritesCtx {
    favorites: Product[];
    count: number;
    toggleFavorite: (product: Product) => void;
    isFavorite: (id: number) => boolean;
}

const Ctx = createContext<FavoritesCtx | null>(null);

export function FavoritesProvider({ children } : { children: ReactNode; }) {
    const [favorites, dispatch] = useReducer(
        reducer, [], () => {
            const saved = localStorage.getItem("favorites");
            return saved ? JSON.parse(saved) : [];
        }
    );

useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
},
[favorites]
);
const value: FavoritesCtx = {
    favorites,
    count: favorites.length,
    toggleFavorite: (product) => dispatch({ type: "toggle", product, }),
    isFavorite: (id) => favorites.some((p) => p.id === id),
};
return (
    <Ctx.Provider value={value}>{children}</Ctx.Provider>
);
}

export function useFavorites() : FavoritesCtx {
    const c= useContext(Ctx);

    if (!c) {
        throw new Error("useFavorites must be inside FavoritesProvider");
    }
    return c;
}