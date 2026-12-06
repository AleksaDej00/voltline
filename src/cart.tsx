import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import type { CartItem, Product } from "./types";

type Action =
  | { type: "add"; product: Product }
  | { type: "remove"; id: number }
  | { type: "setQty"; id: number; quantity: number };

function reducer(state: CartItem[], a: Action): CartItem[] {
  switch (a.type) {
    case "add": {
      const found = state.find((i) => i.product.id === a.product.id);
      return found
      ? state.map((i) => i === found ? {...i, quantity: i.quantity + 1} : i)
      : [...state, { product: a.product, quantity : 1}]
    }
    case "remove":
      return state.filter((i) => i.product.id !== a.id);
    case "setQty":
      return a.quantity < 1
        ? state.filter((i) => i.product.id !== a.id)
        : state.map((i) => (i.product.id === a.id ? { ...i, quantity: a.quantity } : i));
  }
}

interface CartCtx {
  items: CartItem[];
  count: number;
  total: number;
  add: (p: Product) => void;
  remove: (id: number) => void;
  setQty: (id: number, quantity: number) => void;
}
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [],
    () => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) as CartItem[] : [];
});
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(items));
  
}, [items]);
  const value: CartCtx = {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    total: items.reduce((t, i) => t + i.quantity * i.product.price, 0),
    add: (product) => dispatch({ type: "add", product }),
    remove: (id) => dispatch({ type: "remove", id }),
    setQty: (id, quantity) => dispatch({ type: "setQty", id, quantity }),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
