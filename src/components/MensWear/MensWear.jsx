import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { supabase } from "../../supabaseClient";
import menHoodie from "../../assets/mens/menhoodie.png";
import menTrousers from "../../assets/mens/mentrousers.png";
import menTshirt from "../../assets/mens/mentshirt.png";

const localImages = {
  menhoodie: menHoodie,
  mentrousers: menTrousers,
  mentshirt: menTshirt,
};

const getImage = (imageUrl) => {
  // if it matches a local key, use local asset, otherwise use the URL
  const key = imageUrl?.toLowerCase().replace(/\.(png|jpg|jpeg|webp)$/, "");
  return localImages[key] || imageUrl;
};

const MensWear = ({ handleOrderPopup }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category", "mens_wear")
        .order("rating", { ascending: false });

      if (!error) setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div className="mt-14 mb-12">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Explore our collection
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Men's Wear
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Premium styles for every occasion
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-400">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center">
            {products.map((item) => (
              <div
                key={item.id}
                data-aos="fade-up"
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl duration-300 w-[220px] overflow-hidden group"
              >
                <div className="overflow-hidden">
                  <img
                    src={getImage(item.image_url)}
                    alt={item.name}
                    className="w-full h-[200px] object-cover group-hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.round(item.rating) }).map((_, i) => (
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
  );
};

export default MensWear;
