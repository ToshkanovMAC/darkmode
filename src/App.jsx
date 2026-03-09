import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import NewProducts from "./components/NewProducts";
import SpecialService from "./components/SpecialService";
import BestSelling from "./components/BestSelling";
import DeliverySection from "./components/DeliverySection";
import BestSellingGrid from "./components/BestSellingGrid";
import MobileAppSection from "./components/MobileAppSection";
import Footer from "./components/Footer";
import { translations } from "./data/translations";

const App = () => {
  const [language, setLanguage] = useState("eng");

  const t = translations[language];

  return (
    <div className="min-h-screen bg-white text-black transition-colors duration-300">
      <div className="mx-auto max-w-[1440px] px-6">
        <Navbar
          language={language}
          setLanguage={setLanguage}
          t={t}/>

        <Hero t={t} />
        <Categories t={t} />
        <NewProducts t={t} />
        <SpecialService t={t} />
        <BestSelling t={t} />
        <DeliverySection t={t} />
        <BestSellingGrid t={t} />
        <MobileAppSection t={t} />
        <Footer t={t} />
      </div>
    </div>
  );
};

export default App;