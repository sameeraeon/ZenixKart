import { useEffect, useState } from "react";
import { subscribeToFeaturedProducts } from "../lib/firestore";

export function useFeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToFeaturedProducts((items) => {
      setProducts(items);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { products, loading };
}
