
import { useEffect, useState } from "react";
import Header from "../components/layouts/Header";
import Footer from "../components/layouts/Footer";
import ProductCard from "../components/common/ProductCard";
import { getProducts } from "../api/productApi";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();

        setProducts(
          Array.isArray(data) ? data : data.data || []
        );
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Unable to load products.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <>
      <Header />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-10 text-center text-4xl font-bold">
            Our Products
          </h1>

          {loading && (
            <p className="text-center">Loading products...</p>
          )}

          {error && (
            <p className="text-center text-red-500">{error}</p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="text-center">
              No products available.
            </p>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
