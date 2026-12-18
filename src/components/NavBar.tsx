import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoListCircle } from "react-icons/io5";
import { Link } from "react-router-dom";
import { CountryContext } from "../Context/CountryContext";
import gethubberslogo from "../assets/logos/gethubberslogo.png";
import { getSavedProfiles } from "../utils/savedList";

const NavBar = () => {
  const [savedList, setSavedList] = useState(getSavedProfiles);

  useEffect(() => {
    const updateSavedList = () => setSavedList(getSavedProfiles());

    updateSavedList();
    const intervalId = window.setInterval(updateSavedList, 100);

    return () => window.clearInterval(intervalId);
  }, []);

  const { t } = useTranslation();
  const { language, localLanguage, setPreferEnglish } =
    useContext(CountryContext);

  return (
    <div className="z-10 flex h-16 w-full items-center justify-between bg-nordic px-4">
      <div>
        <Link to="/" className="navbar">
          <div>
            <h1 className="m-0 p-0 text-center text-2xl font-bold uppercase text-logo-text md:text-left md:text-4xl">
              <span>Get</span>
              <span className="text-nordic_salmon">Hubbers</span>
            </h1>
          </div>
        </Link>
      </div>
      <div className="flex w-fit items-center sm:gap-4">
        {/* Nothing to switch between in countries where English is the language */}
        {localLanguage !== "en" && (
          <div
            role="group"
            aria-label={t("chooseLanguage")}
            className="flex rounded-full bg-nordic_shade p-1 text-sm font-semibold"
          >
            {[localLanguage, "en"].map((l) => {
              const active = l === language;
              return (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={active}
                  onClick={() => setPreferEnglish(l === "en")}
                  className={`block rounded-full px-3 py-1 uppercase ${
                    active
                      ? "bg-nordic text-nordic_salmon"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>
        )}
        {savedList && savedList.length > 0 && (
          <Link to="/profile-list">
            <div className="relative mx-auto my-2 flex size-12 cursor-pointer flex-col items-center justify-center">
              <div className="absolute right-1 top-0 z-10 flex size-4 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                {savedList.length}
              </div>
              <div className="relative flex cursor-pointer items-start justify-center text-nordic_blue duration-300 ease-in-out hover:text-blue-400">
                <IoListCircle className="bg size-10 cursor-pointer" />
              </div>
            </div>
          </Link>
        )}
        <div>
          <Link to="/">
            <img
              className="hidden h-8 w-9 md:block"
              src={gethubberslogo}
              alt="GetHubber's logo"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
