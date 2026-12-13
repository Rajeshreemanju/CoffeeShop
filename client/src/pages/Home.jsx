
import { useEffect, useState } from "react";

import Hero from "../components/Home/Hero";
import ProductCategory from "../components/Home/ProductCategory";
import Testimonials from "../components/Home/Testimonials";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import Footer from "../components/layouts/Footer";
import Header from "../components/layouts/Header";

import { getCategories } from "../api/categoryApi";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();

        console.log("Categories API response:", data);

        // Support either an array or an object containing an array.
        const categoryList = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : [];

        setCategories(categoryList);
      } catch (err) {
        console.error("Categories fetch failed:", err);
        setError("Unable to load categories.");
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return (
    <>
      <Header />
      <Hero />

      
<section className="px-6 py-12">
  <h2 className="mb-10 text-center text-3xl font-bold">
    Our Products
  </h2>

  {loading && (
    <p className="text-center">Loading categories...</p>
  )}

  {error && (
    <p className="text-center text-red-500">{error}</p>
  )}

  {!loading && !error && categories.length === 0 && (
    <p className="text-center">No categories found.</p>
  )}

  {!loading && !error && categories.length > 0 && (
    <div className="flex flex-wrap justify-center gap-8">
      {categories.map((category) => (
        <ProductCategory
          key={category.id}
          category={category}
        />
      ))}
    </div>
  )}
</section>


      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </>
  );
}