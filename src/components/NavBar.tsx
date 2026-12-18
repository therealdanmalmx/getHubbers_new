// import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoListCircle } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import gethubberslogo from "../assets/logos/gethubberslogo.png";
import {
  getDefaultLocale,
  getLocales,
  getLocaleTags,
  isLocale,
} from "../utils/locals";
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
  const { lang } = useParams();
  const current = lang && isLocale(lang) ? lang : getDefaultLocale();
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
        <nav aria-label={t("nav.language")}>
          <ul className="flex rounded-full bg-nordic_shade p-1 text-sm font-semibold">
            {getLocales().map((l) => {
              const active = l === current;
              return (
                <li key={l}>
                  <Link
                    to={`/${l}`}
                    hrefLang={getLocaleTags(l).hreflang}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-3 py-1 uppercase ${
                      active
                        ? "bg-nordic text-nordic_salmon"
                        : "text-ink-muted hover:text-primary"
                    }`}
                  >
                    {l}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {savedList && savedList.length > 0 && (
          <Link to="/profile-list">
            <div className="relative mx-auto my-2 flex size-12 cursor-pointer flex-col items-center justify-center">
              <div className="absolute right-1 top-0 z-10 flex size-4 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                {savedList.length}
              </div>
              <div className="text-nordic_blue relative flex cursor-pointer items-start justify-center duration-300 ease-in-out hover:text-blue-400">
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
