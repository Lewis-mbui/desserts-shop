import { createContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

export interface CartItem {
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
  | { type: 'DECREMENT', id: string }
  | { type: 'REMOVE', id: string }
  | { type: 'RESET' };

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
    case ('DECREMENT'):
      return { ...state, cart: state.cart.map(item => item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item) }
    case ('REMOVE'):
      return { ...state, cart: state.cart.filter(item => item.id !== action.id) }
    case ('RESET'):
      return { ...state, cart: [] };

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
  const initializer = (): State => {
    const saved = localStorage.getItem('cart');

    if (saved) {
      return {
        cart: JSON.parse(saved)
      };
    }

    return { cart: [] };
  };

  const [state, dispatch] = useReducer(reducer, undefined, initializer);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
    // console.log('saved');
  }, [state.cart])

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider