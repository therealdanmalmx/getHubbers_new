import { useContext, useState } from "react";
import { CircleFlag } from "react-circle-flags";
import { useTranslation } from "react-i18next";
import { IoChevronDownSharp, IoChevronUpOutline } from "react-icons/io5";
import { CountryContext } from "../Context/CountryContext";

const DropdownCountries = () => {
  const { t } = useTranslation();
  const countryList = [
    { name: "Deutschland", code: "de" },
    { name: "Danmark", code: "dk" },
    { name: "Espanha", code: "es" },
    { name: "Ireland", code: "ie" },
    { name: "Suomi", code: "fi" },
    { name: "France", code: "fr" },
    { name: "United Kingdom", code: "gb" },
    { name: "Italia", code: "it" },
    { name: "Norge", code: "no" },
    { name: "Nederland", code: "nl" },
    { name: "Polska", code: "pl" },
    { name: "Portugal", code: "pt" },
    { name: "Sverige", code: "se" },
  ];

  const { countryCode, setCountryCode, setCountry } =
    useContext(CountryContext);

  // Follows the context, so it updates when the country is detected.
  // The saved code is only used until the context has loaded.
  const activeCode = countryCode || localStorage.getItem("country_code");
  const selected =
    countryList.find((c) => c.code === activeCode) ??
    countryList.find((c) => c.code === "gb")!;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-52">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-full bg-nordic px-4 py-2"
      >
        <div className={"flex w-full items-center justify-between text-white"}>
          <span className="flex items-center gap-2 text-nordic_salmon">
            <CircleFlag countryCode={selected.code} className="size-5" />
            {t(selected.name.toLowerCase())}
          </span>
          <span>
            {isOpen ? <IoChevronUpOutline /> : <IoChevronDownSharp />}
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="absolute bottom-full z-50 mb-2 max-h-60 w-full overflow-y-auto bg-nordic">
          {[...countryList]
            .sort((a, b) =>
              t(a.name.toLowerCase()).localeCompare(t(b.name.toLowerCase())),
            )
            .map((country) => (
              <div
                key={country.code}
                onClick={() => {
                  setCountry(country.name);
                  setCountryCode(country.code);
                  localStorage.setItem("country_code", country.code);
                  setIsOpen(false);
                }}
                className={`flex cursor-pointer items-center gap-2 p-4 text-white hover:bg-nordic_asccent ${country.name === selected.name && "bg-nordic_shade"}`}
              >
                <CircleFlag countryCode={country.code} className="size-5" />
                {t(country.name.toLowerCase())}
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default DropdownCountries;
