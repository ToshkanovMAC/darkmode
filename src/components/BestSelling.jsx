import { useState } from "react";

import breadImg from "../assets/bread.png";
import iceCreamImg from "../assets/icecream.png";
import papayaImg from "../assets/papaya.png";
import saladImg from "../assets/vegetables.svg";

import plusIcon from "../assets/plus.svg";
import refreshIcon from "../assets/refresh.svg";
import heartIcon from "../assets/heart.svg";
import searchIcon from "../assets/searchch.svg";
import arrowLeftIcon from "../assets/arrow-right.svg";
import arrowRightIcon from "../assets/arrow-left.svg";

const BestSelling = ({ t }) => {
  const [activeTab, setActiveTab] = useState("fruits");

  const tabs = [
    { id: "fruits", label: t.fruitsTab },
    { id: "vegetable", label: t.vegetableTab },
    { id: "meal", label: t.mealTab },
    { id: "milk", label: t.milkTab },
    { id: "cakes", label: t.cakesTab },
    { id: "drinks", label: t.drinksTab },
  ];

  const products = [
    {
      id: 1,
      image: breadImg,
      title: t.bestProduct1,
      oldPrice: "$40.00",
      newPrice: "$30.00",
      size: "(1kg)",
    },
    {
      id: 2,
      image: iceCreamImg,
      title: t.bestProduct2,
      oldPrice: "$20.00",
      newPrice: "$15.00",
      size: "(450ml)",
    },
    {
      id: 3,
      image: saladImg,
      title: t.bestProduct3,
      oldPrice: "$25.00",
      newPrice: "$15.00",
      size: "(1.5kg)",
    },
    {
      id: 4,
      image: papayaImg,
      title: t.bestProduct4,
      oldPrice: "$45.00",
      newPrice: "$35.00",
      size: "(1.5kg)",
    },
  ];

  return (
    <section className="bg-[white] py-[100px]">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-[2px] w-[68px] bg-[#666666]"></span>
          <h2 className="text-[28px] font-bold text-[#2b2b2b]">
            {t.bestSellingTitle}
          </h2>
          <span className="h-[2px] w-[68px] bg-[#666666]"></span>
        </div>

        <div className="mb-12 flex items-center justify-center gap-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`text-[18px] font-medium transition ${
                activeTab === tab.id
                  ? "text-[#ff2b43] underline underline-offset-[6px]"
                  : "text-[#666666]"
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-8">
          {products.map((item) => (
            <div key={item.id} className="bg-white p-4">
              <div className="bg-[#efefef] p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="mx-auto h-[320px] w-full object-contain"/>
              </div>

              <div className="mt-4 inline-flex items-center gap-5 bg-white px-5 py-3 shadow-sm">
                <button type="button">
                  <img src={plusIcon} alt="plus" className="h-5 w-5" />
                </button>

                <button type="button">
                  <img src={refreshIcon} alt="refresh" className="h-5 w-5" />
                </button>

                <button type="button">
                  <img src={heartIcon} alt="heart" className="h-5 w-5" />
                </button>

                <button type="button">
                  <img src={searchIcon} alt="search" className="h-5 w-5" />
                </button>
              </div>

              <h3 className="mt-4 line-clamp-1 text-[20px] font-medium text-[#5a5a5a]">
                {item.title}
              </h3>

              <div className="mt-3 flex items-center gap-3">
                <span className="text-[18px] text-[#8d8d8d] line-through">
                  {item.oldPrice}
                </span>
                <span className="text-[20px] font-bold text-[#2b2b2b]">
                  {item.newPrice}
                </span>
                <span className="text-[18px] text-[#444444]">
                  {item.size}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center gap-4">
          <button
            type="button"
            className="flex h-[50px] w-[50px] items-center justify-center border border-[#ff2b43]">
            <img src={arrowLeftIcon} alt="left" className="h-4 w-4" />
          </button>

          <button
            type="button"
            className="flex h-[50px] w-[50px] items-center justify-center bg-[#ff2b43]">
            <img src={arrowRightIcon} alt="right" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSelling;