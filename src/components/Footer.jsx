import logo from "../assets/Logo.svg";

import facebookIcon from "../assets/facebook.svg";
import linkedinIcon from "../assets/linkedin.svg";
import instagramIcon from "../assets/instagram.svg";
import behanceIcon from "../assets/behance.svg";
import dribbbleIcon from "../assets/dribbble.svg";

import applePayIcon from "../assets/apple-pay.svg";
import amazonPayIcon from "../assets/amazon-pay.svg";
import googlePayIcon from "../assets/google-pay.svg";
import visaIcon from "../assets/visa.svg";
import mastercardIcon from "../assets/mastercard.svg";
import payoneerIcon from "../assets/payoneer.svg";

const Footer = ({ t }) => {
  return (
    <footer className="bg-[white] pt-[110px] pb-[40px]">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr] gap-[90px]">
          <div>
            <img src={logo} alt="logo" className="w-[240px]" />

            <p className="mt-10 max-w-[360px] text-[20px] leading-[1.8] text-[#666666]">
              {t.footerDesc1}
              <br />
              {t.footerDesc2}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <img src={facebookIcon} alt="facebook" className="h-7 w-7" />
              <img src={linkedinIcon} alt="linkedin" className="h-7 w-7" />
              <img src={instagramIcon} alt="instagram" className="h-7 w-7" />
              <img src={behanceIcon} alt="behance" className="h-7 w-7" />
              <img src={dribbbleIcon} alt="dribbble" className="h-7 w-7" />
            </div>
          </div>

          <div>
            <h3 className="text-[30px] font-bold text-[#2b2b2b]">
              {t.footerHelpTitle}
            </h3>

            <div className="mt-8 h-[2px] w-[90px] bg-[#8c8c8c]"></div>

            <ul className="mt-8 space-y-5">
              <li className="text-[20px] text-[#666666]">{t.footerHelp1}</li>
              <li className="text-[20px] text-[#666666]">{t.footerHelp2}</li>
              <li className="text-[20px] text-[#666666]">{t.footerHelp3}</li>
              <li className="text-[20px] text-[#666666]">{t.footerHelp4}</li>
              <li className="text-[20px] text-[#666666]">{t.footerHelp5}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[30px] font-bold text-[#2b2b2b]">
              {t.footerAboutTitle}
            </h3>

            <div className="mt-8 h-[2px] w-[90px] bg-[#8c8c8c]"></div>

            <ul className="mt-8 space-y-5">
              <li className="text-[20px] text-[#666666]">{t.footerAbout1}</li>
              <li className="text-[20px] text-[#666666]">{t.footerAbout2}</li>
              <li className="text-[20px] text-[#666666]">{t.footerAbout3}</li>
              <li className="text-[20px] text-[#666666]">{t.footerAbout4}</li>
              <li className="text-[20px] text-[#666666]">{t.footerAbout5}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[30px] font-bold text-[#2b2b2b]">
              {t.footerCategoryTitle}
            </h3>

            <div className="mt-8 h-[2px] w-[90px] bg-[#8c8c8c]"></div>

            <ul className="mt-8 space-y-5">
              <li className="text-[20px] text-[#666666]">{t.footerCategory1}</li>
              <li className="text-[20px] text-[#666666]">{t.footerCategory2}</li>
              <li className="text-[20px] text-[#666666]">{t.footerCategory3}</li>
              <li className="text-[20px] text-[#666666]">{t.footerCategory4}</li>
              <li className="text-[20px] text-[#666666]">{t.footerCategory5}</li>
            </ul>
          </div>
        </div>

        <div className="mt-[90px] flex items-end justify-between">
          <p className="text-[20px] text-[#666666]">
            {t.footerCopy}
          </p>

          <div className="flex items-center gap-3">
            <img src={applePayIcon} alt="apple pay" className="h-10" />
            <img src={amazonPayIcon} alt="amazon pay" className="h-10" />
            <img src={googlePayIcon} alt="google pay" className="h-10" />
            <img src={visaIcon} alt="visa" className="h-10" />
            <img src={mastercardIcon} alt="mastercard" className="h-10" />
            <img src={payoneerIcon} alt="payoneer" className="h-10" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
