import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCrosshair } from "react-icons/lu";
import { CountryContext } from "../Context/CountryContext";
import { SearchContext } from "../Context/SearchContext";

const SearchField = () => {
  const { getSearchCity } = useContext(SearchContext);
  const { formattedCountry } = useContext(CountryContext);
  const { t } = useTranslation();
  const [cityInput, setCityInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stops the browser from reloading the page
    getSearchCity(cityInput);
  };

  return (
    <div
      className={`mx-0 flex h-[calc(100%_-_550px)] flex-col items-center justify-center sm:mx-auto sm:h-[calc(100%_-_300px)] small-screen:justify-between small-screen:pt-8 ${window.innerHeight === 600 && "pt-12"}`}
    >
      <h1 className="my-4 flex w-fit items-center gap-2 text-balance rounded-full bg-nordic_shade px-4 py-2 text-center text-base text-nordic_salmon sm:text-lg">
        <LuCrosshair />
        {t("logoText")}
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex w-11/12 items-center justify-center lg:w-full"
      >
        <input
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          className="w-5/6 rounded-l-xl border-nordic_shade bg-nordic_shade p-4 text-nordic_salmon outline-none md:w-96 lg:p-5"
          placeholder={t("searchFieldPlaceholder", {
            formattedCountry,
          })}
        />
        <button
          className="rounded-r-xl border-nordic_salmon bg-nordic_salmon p-4 font-bold text-nordic"
          type="submit"
        >
          {t("searchButton")}
          <span className="mx-2 hidden rounded bg-red-300 px-3 py-1 font-mono text-base font-semibold lg:inline-flex">
            ↵ Enter
          </span>
        </button>
      </form>
    </div>
  );
};

export default SearchField;
