import steakImg from "../assets/steak.png";
import checkIcon from "../assets/check.svg";
import accentIcon from "../assets/element.svg";

const DeliverySection = ({ t }) => {
  return (
    <section className="bg-[white] py-[110px]">
      <div className="mx-auto max-w-[1440px] px-6">

        <div className="grid grid-cols-2 items-center gap-[60px]">

          <div>
            <img
              src={steakImg}
              alt="steak"
              className="w-full max-w-[640px] object-cover"/>
          </div>

          <div className="flex flex-col justify-center">

            <h2 className="text-[56px] font-bold leading-[1.2] text-[#2b2b2b]">
              {t.deliveryTitle1}
            </h2>

            <h2 className="mt-2 text-[56px] font-bold leading-[1.2] text-[#2b2b2b]">
              {t.deliveryTitle2}
            </h2>

            <div className="mt-2 flex items-center gap-3">
              <h2 className="text-[56px] font-bold text-[#2b2b2b]">
                <span className="bg-[#f8dfe5] px-2">
                  {t.deliveryTitle3}
                </span>
              </h2>

              <img
                src={accentIcon}
                alt="accent"
                className="h-[30px]"/>
            </div>

            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.8] text-[#666]">
              {t.deliveryDesc}
            </p>

            <div className="mt-6 flex gap-10">

              <div className="flex items-center gap-3">
                <img src={checkIcon} className="w-[22px]" />
                <span className="text-[18px] text-[#666]">
                  {t.deliveryFeature1}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img src={checkIcon} className="w-[22px]" />
                <span className="text-[18px] text-[#666]">
                  {t.deliveryFeature2}
                </span>
              </div>

            </div>

            <button className="mt-8 w-[160px] border border-[#ff2b43] py-3 text-[#ff2b43] font-semibold transition hover:bg-[#ff2b43] hover:text-white">
              {t.findNow}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default DeliverySection;