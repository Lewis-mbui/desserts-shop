import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface State {
  cart: CartItem[]
}

type Action = { type: 'INIT', cart: CartItem[] }
  | { type: 'ADD', item: { id: string, name: string, price: number } }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case ('INIT'):
      return { ...state, cart: action.cart }
    case ('ADD'):
      const item = state.cart.find(item => item.id === action.item.id)
      if (!item) {
        return { ...state, cart: [...state.cart, { ...action.item, quantity: 1 }] }
      } else
        return { ...state, cart: state.cart.map(item => item.id === action.item.id ? { ...item, quantity: item.quantity + 1 } : item) }

    default: return state;
  }
}

interface CartContextType {
  state: State;
  dispatch: Dispatch<Action>;
}

export const CartContext = createContext<CartContextType | null>(null)

interface Props { children: ReactNode }

const CartProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, { cart: [] });

  useEffect(() => {
    const saved = localStorage.getItem('cart');

    if (saved) {
      const cart = JSON.parse(saved) as CartItem[];
      dispatch({ type: 'INIT', cart })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart])

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider