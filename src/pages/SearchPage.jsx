import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const SearchPage = ({ handleOrderPopup }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      if (!query.trim()) {
        setProducts([]);
        setLoading(false);
        return;
      }

      // Search across name or description if possible, else just name
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .ilike("name", `%${query}%`)
        .order("rating", { ascending: false });

      if (!error) setProducts(data || []);
      setLoading(false);
    };

    fetchProducts();
  }, [query]);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup} />
      <div className="mt-14 mb-12 min-h-screen">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-10 max-w-[600px] mx-auto">
            <p className="text-sm text-primary">Search Results</p>
            <h1 className="text-3xl font-bold">
              {query ? `Results for "${query}"` : "Search"}
            </h1>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-gray-400">No products found matching your search.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl duration-300 w-[220px] overflow-hidden group"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-[200px] object-cover group-hover:scale-105 duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.round(item.rating || 0) }).map((_, i) => (
                        <FaStar key={i} className="text-primary text-sm" />
                      ))}
                      <span className="text-xs text-gray-400 ml-1">{item.rating}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-primary font-bold">${item.price}</span>
                      <button
                        onClick={handleOrderPopup}
                        className="bg-primary text-white text-sm px-3 py-1 rounded-full hover:scale-105 duration-200"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SearchPage;
