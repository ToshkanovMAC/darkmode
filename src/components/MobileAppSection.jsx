import appPreview from "../assets/mobile.png";
import googlePlayIcon from "../assets/google-play.png";
import appStoreIcon from "../assets/app-store.svg";

const MobileAppSection = ({ t }) => {
  return (
    <section className="bg-[#f6f6f6] py-[120px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-[80px] px-6">

        <div className="max-w-[820px]">

          <h2 className="max-w-[820px] text-[64px] font-bold leading-[1.25] text-[#2b2b2b]">
            Make your online shop sob <br />
            ready with our mobile all
          </h2>

          <p className="mt-6 max-w-[700px] text-[20px] leading-[1.8] text-[#666]">
            {t.mobileDesc}
          </p>

          <div className="mt-10 flex gap-6">

            <button className="flex items-center gap-4 rounded-[8px] bg-[#2f2f2f] px-6 py-4 text-white">
              <img src={googlePlayIcon} className="h-[36px]" />

              <div className="text-left">
                <p className="text-[14px] opacity-70">
                  GET IT ON
                </p>
                <p className="text-[20px] font-semibold">
                  Google Play
                </p>
              </div>
            </button>

            <button className="flex items-center gap-4 rounded-[8px] bg-[#2f2f2f] px-6 py-4 text-white">
              <img src={appStoreIcon} className="h-[36px]" />

              <div className="text-left">
                <p className="text-[14px] opacity-70">
                  Download on the
                </p>
                <p className="text-[20px] font-semibold">
                  App Store
                </p>
              </div>
            </button>

          </div>
        </div>

        <div className="flex justify-end">
          <img
            src={appPreview}
            alt="mobile app"
            className="max-w-[650px] object-contain"/>
        </div>

      </div>
    </section>
  );
};

export default MobileAppSection;