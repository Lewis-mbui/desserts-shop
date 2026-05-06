import { createContext, useEffect, useState, type ReactNode } from "react";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: {
    thumnbnail: string;
    mobile: string;
    tablet: string;
    desktop: string;
  }
}

interface ProductsContextType {
  products: Product[];
}

export const ProductsContext = createContext<ProductsContextType | null>(null);


const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/data/data.json')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [])

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  )
}

export default ProductsProvider;