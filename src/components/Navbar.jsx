import logo from "../assets/Logo.svg";
import searchIcon from "../assets/search.svg";
import userIcon from "../assets/user.svg";
import cartIcon from "../assets/cart.svg";
import globeIcon from "../assets/globe.svg";

const Navbar = ({ language, setLanguage, t }) => {

  const toggleLanguage = () => {
    setLanguage(language === "eng" ? "uz" : "eng");
  };

  return (
    <div className="flex items-center justify-between py-6">

      <img src={logo} alt="logo" className="w-32" />

      <ul className="flex gap-8 font-medium">
        <li>{t.home}</li>
        <li>{t.category}</li>
        <li>{t.shop}</li>
        <li>{t.blog}</li>
        <li>{t.page}</li>
      </ul>

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm"
          />
          <img src={searchIcon} className="w-4" />
        </div>

        <button>
          <img src={userIcon} className="w-5" />
        </button>

        <button>
          <img src={cartIcon} className="w-5" />
        </button>

        <button onClick={toggleLanguage}>
          <img src={globeIcon} className="w-5" />
        </button>

      </div>
    </div>
  );
};

export default Navbar;
