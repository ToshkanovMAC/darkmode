import beef1 from "../assets/beef1.png";
import beef2 from "../assets/beef2.png";
import beef3 from "../assets/beef3.png";
import deliveryIcon from "../assets/delivery.svg";
import cherryIcon from "../assets/cherry.svg";

const SpecialService = ({ t }) => {
  return (
    <section className="relative overflow-hidden bg-[#f6f6f6] py-[120px]">

      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6">
        <div className="relative h-[620px] w-[760px]">
          <div className="absolute left-[10px] top-[120px] h-[290px] w-[290px] rotate-45 overflow-hidden rounded-[34px]">
            <img
              src={beef1}
              alt="food"
              className="h-full w-full -rotate-45 scale-[1.42] object-cover"/>
          </div>

          <div className="absolute left-[290px] top-[55px] flex h-[155px] w-[155px] rotate-45 items-center justify-center rounded-[30px] bg-[#f9e7eb]">
            <div className="-rotate-45 text-center">
              <img
                src={deliveryIcon}
                alt="delivery"
                className="mx-auto mb-3 h-10 w-10 object-contain"
              />
              <p className="text-[18px] font-semibold text-[#ff2b43]">
                {t.freeDelivery}
              </p>
            </div>
          </div>

          <div className="absolute left-[485px] top-[120px] h-[290px] w-[290px] rotate-45 overflow-hidden rounded-[34px]">
            <img
              src={beef2}
              alt="beef"
              className="h-full w-full -rotate-45 scale-[1.42] object-cover"
            />
          </div>

          <div className="absolute left-[250px] top-[370px] h-[290px] w-[290px] rotate-45 overflow-hidden rounded-[34px]">
            <img
              src={beef3}
              alt="grill"
              className="h-full w-full -rotate-45 scale-[1.42] object-cover"
            />
          </div>

          <img
            src={cherryIcon}
            alt="cherry"
            className="absolute left-[615px] top-[505px] h-[86px] w-[82px] object-contain"
          />
        </div>

        <div className="max-w-[560px] pl-8">
          <h2 className="text-[64px] font-bold leading-[1.18] text-[#666666]">
            {t.specialService}
          </h2>

          <h3 className="mt-4 text-[72px] font-bold leading-[1.05] text-[#ff2b43]">
            {t.freshBeef}
          </h3>

          <div className="mt-8 flex items-center gap-5">
            <span className="text-[34px] font-semibold text-[#8f8f8f] line-through">
              $20.00
            </span>
            <span className="text-[36px] font-bold text-[#2b2b2b]">
              $18.00
            </span>
          </div>

          <button className="mt-10 border border-[#ff2b43] px-10 py-4 text-[18px] font-semibold text-[#ff2b43] transition hover:bg-[#ff2b43] hover:text-white">
            {t.shopNow}
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpecialService;