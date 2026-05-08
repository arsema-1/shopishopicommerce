import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa6";
import { supabase } from "../../supabaseClient";

const categories = [
  { label: "All", value: null },
  { label: "Top Rated", value: "top_rated" },
  { label: "Kids Wear", value: "kids_wear" },
  { label: "Mens Wear", value: "mens_wear" },
  { label: "Electronics", value: "electronics" },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      let query = supabase.from("products").select("*").order("rating", { ascending: false });

      if (activeCategory) {
        query = query.eq("category", activeCategory);
      }

      const { data, error } = await query;
      if (!error) setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, [activeCategory]);

  return (
    <div className="mt-14 mb-12">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-6 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Selling Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>

        {/* Category Filter */}
        <div data-aos="fade-up" className="flex justify-center gap-3 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-1 rounded-full text-sm border transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-primary text-white border-primary"
                  : "border-primary text-primary hover:bg-primary hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
              {products.map((data) => (
                <div
                  data-aos="fade-up"
                  key={data.id}
                  className="space-y-3"
                >
                  <img
                    src={data.image_url}
                    alt={data.name}
                    className="h-[220px] w-[150px] object-cover rounded-md"
                  />
                  <div>
                    <h3 className="font-semibold">{data.name}</h3>
                    <p className="text-sm text-gray-600">${data.price}</p>
                    <div className="flex items-center gap-1">
                      <FaStar className="text-primary" />
                      <span>{data.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <button className="text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md">
                View All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
