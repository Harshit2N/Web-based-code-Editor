import { useState } from "react";
import { LANGUAGE_VERSIONS } from "../../constants";

const languages = Object.entries(LANGUAGE_VERSIONS);

const LanguageSelector = ({ language, onSelect }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="ml-2 mb-4 relative">
      
      {/* Label */}
      <p className="mb-2 text-lg text-gray-200">Language:</p>

      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
      >
        {language}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute mt-2 w-56 bg-[#110c1b] border border-gray-800 rounded-lg shadow-lg z-50">
          {languages.map(([lang, version]) => (
            <div
              key={lang}
              onClick={() => {
                onSelect(lang);
                setOpen(false);
              }}
              className={`px-4 py-2 cursor-pointer flex justify-between items-center
              ${
                lang === language
                  ? "bg-gray-900 text-blue-400"
                  : "text-gray-200 hover:bg-gray-900 hover:text-blue-400"
              }`}
            >
              <span>{lang}</span>
              <span className="text-gray-500 text-sm">({version})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
