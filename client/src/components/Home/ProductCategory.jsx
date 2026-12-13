
import { useEffect, useState } from "react";
import { getProducts } from "../../api/productApi";
import ProductCard from "../common/ProductCard";

export default function ProductCategory({ category }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const data = await getProducts({
          category: category.slug,
        });

        const productList = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : [];

        setProduct(productList[0] || null);
      } catch (error) {
        console.error(
          `Error fetching ${category.name} products:`,
          error
        );
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [category.slug, category.name]);

  return (
    <div className="w-full max-w-[320px]">
      <h3 className="mb-4 text-center text-xl font-semibold">
        {category.name}
      </h3>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : product ? (
        <ProductCard product={product} />
      ) : (
        <p className="text-center text-gray-500">
          No products available.
        </p>
      )}
    </div>
  );
}
