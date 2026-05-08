import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";
import MensWear from "./components/MensWear/MensWear";
import CategoryPage from "./pages/CategoryPage";
import SearchPage from "./pages/SearchPage";

const HomePage = ({ handleOrderPopup }) => {
  React.useEffect(() => {
    AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup} />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Products />
      <TopProducts handleOrderPopup={handleOrderPopup} />
      <MensWear handleOrderPopup={handleOrderPopup} />
      <Banner />
      <Subscribe />
      <Testimonials />
      <Footer />
    </div>
  );
};

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => setOrderPopup(!orderPopup);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage handleOrderPopup={handleOrderPopup} />} />
        <Route path="/category/:category" element={<CategoryPage handleOrderPopup={handleOrderPopup} />} />
        <Route path="/search" element={<SearchPage handleOrderPopup={handleOrderPopup} />} />
      </Routes>
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </BrowserRouter>
  );
};

export default App;
