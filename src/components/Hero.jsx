import sushiImg from "../assets/sushi.png";

const Hero = ({ t }) => {
  return (
    <section className="flex items-center justify-between pt-10 pb-20">
      <div className="max-w-[650px]">
        <h1 className="text-[72px] font-bold leading-[1.15] text-black">
          {t.heroTitle1}
        </h1>

        <h2 className="mt-4 text-[72px] font-bold leading-[1.15] text-[#ff2b43]">
          {t.heroTitle2}
        </h2>

        <p className="mt-8 max-w-[560px] text-[20px] leading-[1.8] text-[#666666]">
          {t.heroDesc}
        </p>

        <div className="mt-10 flex items-center gap-6">
          <button className="rounded-[10px] bg-[#ff2b43] px-10 py-4 text-[24px] font-semibold text-white">
            {t.buyNow}
          </button>

          <button className="rounded-[10px] border border-[#d9d9d9] px-10 py-4 text-[24px] font-semibold text-black">
            {t.seeMore}
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <img
          src={sushiImg}
          alt="sushi"
          className="w-[700px] max-w-full object-contain"
        />
      </div>
    </section>
  );
};

export default Hero;