const LanguageSwitcher = ({ language, setLanguage }) => {
  return (
    <div className="flex gap-2">

      <button
        onClick={() => setLanguage("eng")}
        className={`px-2 py-1 border rounded ${
          language === "eng" ? "bg-red-500 text-white" : ""
        }`}>
        ENG
      </button>

      <button
        onClick={() => setLanguage("uz")}
        className={`px-2 py-1 border rounded ${
          language === "uz" ? "bg-red-500 text-white" : ""
        }`}>
        UZ
      </button>

    </div>
  );
};

export default LanguageSwitcher;