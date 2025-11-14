import { useEffect, useState } from "react";
import Directory from "../compo/directory/directory-conpo";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home({ add }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const charger = async () => {
      try {
        setLoading(true);
        const data = await fetch("https://dummyjson.com/products");
        const res = await data.json();
        setProducts(res.products);
        console.log(res.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    charger();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return <Directory add={add} categories={products} />;
}
