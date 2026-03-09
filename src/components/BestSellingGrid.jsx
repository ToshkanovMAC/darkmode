import coffeeImg from "../assets/coffee.png";

import peanutOilImg from "../assets/oil.png";
import primeBeefImg from "../assets/beef.png";
import mulberryImg from "../assets/mulberry.png";
import coconutMilkImg from "../assets/milk.png";
import creamCakeImg from "../assets/cake.png";
import crownDaisyImg from "../assets/daisy.png";
import deliciousMilkImg from "../assets/delicious-milk.png";
import freshAppleImg from "../assets/apple.png";
import chickenMeatImg from "../assets/meat.png";
import freshFishImg from "../assets/fish.png";
import mixJuiceImg from "../assets/juice.png";
import kiwiFruitImg from "../assets/fruit.png";

import bagIcon from "../assets/bag.svg";
import plusIcon from "../assets/plus.svg";
import starIcon from "../assets/star.svg";

const BestSellingGrid = ({ t }) => {
  const tabs = [
    t.fruitsTab,
    t.vegetableTab,
    t.mealTab,
    t.milkTab,
    t.cakesTab,
    t.drinksTab,
  ];

  const products = [
    {
      id: 1,
      image: peanutOilImg,
      title: t.gridProduct1,
      oldPrice: "$25.00",
      newPrice: "$20.00",
      rating: "(05)",
    },
    {
      id: 2,
      image: primeBeefImg,
      title: t.gridProduct2,
      oldPrice: "$35.00",
      newPrice: "$28.00",
      rating: "(04)",
    },
    {
      id: 3,
      image: mulberryImg,
      title: t.gridProduct3,
      oldPrice: "$25.00",
      newPrice: "$20.00",
      rating: "(35)",
    },
    {
      id: 4,
      image: coconutMilkImg,
      title: t.gridProduct4,
      oldPrice: "$8.00",
      newPrice: "$6.00",
      rating: "(10)",
    },
    {
      id: 5,
      image: creamCakeImg,
      title: t.gridProduct5,
      oldPrice: "$17.00",
      newPrice: "$12.00",
      rating: "(02)",
    },
    {
      id: 6,
      image: crownDaisyImg,
      title: t.gridProduct6,
      oldPrice: "$22.00",
      newPrice: "$15.00",
      rating: "(23)",
    },
    {
      id: 7,
      image: deliciousMilkImg,
      title: t.gridProduct7,
      oldPrice: "$12.00",
      newPrice: "$8.00",
      rating: "(16)",
    },
    {
      id: 8,
      image: freshAppleImg,
      title: t.gridProduct8,
      oldPrice: "$12.00",
      newPrice: "$8.00",
      rating: "(08)",
    },
    {
      id: 9,
      image: chickenMeatImg,
      title: t.gridProduct9,
      oldPrice: "$15.00",
      newPrice: "$10.00",
      rating: "(19)",
    },
    {
      id: 10,
      image: freshFishImg,
      title: t.gridProduct10,
      oldPrice: "$18.00",
      newPrice: "$12.00",
      rating: "(01)",
    },
    {
      id: 11,
      image: mixJuiceImg,
      title: t.gridProduct11,
      oldPrice: "$15.00",
      newPrice: "$8.00",
      rating: "(09)",
      filledButton: true,
    },
    {
      id: 12,
      image: kiwiFruitImg,
      title: t.gridProduct12,
      oldPrice: "$8.00",
      newPrice: "$5.00",
      rating: "(09)",
    },
  ];

  return (
    <section className="bg-[#f6f6f6] py-[110px]">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-[2px] w-[68px] bg-[#666666]"></span>
          <h2 className="text-[28px] font-bold text-[#2b2b2b]">
            {t.bestSellingShortTitle}
          </h2>
          <span className="h-[2px] w-[68px] bg-[#666666]"></span>
        </div>

        <div className="mb-12 flex items-center justify-center gap-10">
          {tabs.map((tab, index) => (
            <button
              key={index}
              type="button"
              className={`text-[18px] font-medium ${
                index === 0
                  ? "text-[#ff2b43] underline underline-offset-[6px]"
                  : "text-[#666666]"}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[306px_1fr] gap-8">
          <div className="bg-white p-4 shadow-sm">
            <div className="bg-[#f3f3f3] p-4">
              <img
                src={coffeeImg}
                alt={t.featuredCoffeeTitle}
                className="mx-auto h-[320px] w-full object-contain"/>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-3">
              <div className="bg-[#f9e3e8] py-3 text-center">
                <p className="text-[18px] font-bold text-[#ff2b43]">3</p>
                <p className="text-[14px] font-semibold leading-none text-[#ff2b43]">
                  {t.day}
                </p>
              </div>

              <div className="bg-[#f9e3e8] py-3 text-center">
                <p className="text-[18px] font-bold text-[#ff2b43]">16</p>
                <p className="text-[14px] font-semibold leading-none text-[#ff2b43]">
                  {t.hour}
                </p>
              </div>

              <div className="bg-[#f9e3e8] py-3 text-center">
                <p className="text-[18px] font-bold text-[#ff2b43]">25</p>
                <p className="text-[14px] font-semibold leading-none text-[#ff2b43]">
                  {t.min}
                </p>
              </div>

              <div className="bg-[#f9e3e8] py-3 text-center">
                <p className="text-[18px] font-bold text-[#ff2b43]">10</p>
                <p className="text-[14px] font-semibold leading-none text-[#ff2b43]">
                  {t.sec}
                </p>
              </div>
            </div>

            <h3 className="mt-4 text-[28px] font-bold text-[#2b2b2b]">
              {t.featuredCoffeeTitle}
            </h3>

            <p className="mt-2 text-[18px] leading-[1.5] text-[#666666]">
              {t.featuredCoffeeDesc}
            </p>

            <div className="mt-4 flex items-center gap-5">
              <span className="text-[22px] text-[#8d8d8d] line-through">
                $25.00
              </span>
              <span className="text-[24px] font-bold text-[#ff2b43]">
                $20.00
              </span>
            </div>

            <div className="mt-6 flex gap-4">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-3 bg-[#ff1744] px-4 py-4 text-[18px] font-semibold text-white">
                <img src={bagIcon} alt="bag" className="h-5 w-5" />
                {t.addToBag}
              </button>

              <button
                type="button"
                className="flex h-[56px] w-[60px] items-center justify-center bg-[#f9e3e8]">
                <img src={plusIcon} alt="plus" className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {products.map((item) => (
              <div key={item.id} className="bg-white p-3 shadow-sm">
                <div className="grid grid-cols-[120px_1fr] gap-4">
                  <div className="bg-[#f3f3f3] p-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="mx-auto h-[120px] w-full object-contain"/>
                  </div>

                  <div className="pt-2">
                    <h3 className="line-clamp-1 text-[16px] font-bold text-[#2b2b2b]">
                      {item.title}
                    </h3>

                    <div className="mt-1 flex items-center gap-3">
                      <span className="text-[14px] text-[#8d8d8d] line-through">
                        {item.oldPrice}
                      </span>
                      <span className="text-[16px] font-bold text-[#ff1744]">
                        {item.newPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`mt-3 h-[50px] w-[126px] border text-[16px] font-semibold transition ${
                        item.filledButton
                          ? "border-[#ff1744] bg-[#ff1744] text-white"
                          : "border-[#ff1744] text-[#ff1744] hover:bg-[#ff1744] hover:text-white"}`}>
                      {t.buyNow}
                    </button>

                    <div className="mt-3 flex items-center gap-1">
                      {[...Array(5)].map((_, index) => (
                        <img
                          key={index}
                          src={starIcon}
                          alt="star"
                          className="h-[10px] w-[10px]"/>
                      ))}
                      <span className="ml-1 text-[12px] text-[#ff1744]">
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSellingGrid;