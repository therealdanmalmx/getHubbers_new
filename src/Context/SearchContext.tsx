"use client";
import {
  FC,
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { CountryContext } from "./CountryContext";
import { FetchContext } from "./FetchContext";

type SearchContextType = {
  selectedIcons: string[];
  setSelectedIcons: (value: string[]) => void;
  toggleChosenIcons: (icon: string) => void;
  getSearchCity: (input: string) => void;
  searchText: string;
};

const cityModules = import.meta.glob<{ default: string[] }>(
  "../utils/cities/*.ts",
  { eager: true },
);

// Exported next to its provider on purpose, this only affects hot reload in dev
// eslint-disable-next-line react-refresh/only-export-components
export const SearchContext = createContext<SearchContextType>({
  selectedIcons: [],
  setSelectedIcons: () => {},
  toggleChosenIcons: () => {},
  getSearchCity: () => {},
  searchText: "",
});

export const SearchProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { getHubberProfiles } = useContext(FetchContext);

  const navigate = useNavigate();
  const { formattedCountry, country } = useContext(CountryContext);
  const { t } = useTranslation();

  const [selectedIcons, setSelectedIcons] = useState<string[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [cityList, setCityList] = useState<string[]>([]);

  const toggleChosenIcons = (icon: string) => {
    setSelectedIcons((prevIcons) => {
      if (prevIcons.includes(icon)) {
        return prevIcons.filter((i) => i !== icon);
      } else {
        return [...prevIcons, icon];
      }
    });
  };

  const countryCode = localStorage.getItem("country_code");

  useEffect(() => {
    const module = cityModules[`../utils/cities/${countryCode}.ts`];

    if (module) {
      setCityList(module.default);
    } else {
      console.error("Error loading cities:", countryCode);
      setCityList([]);
    }
  }, [countryCode]);

  const getSearchCity = async (input: string) => {
    if (selectedIcons.length === 0) {
      toast.error(t("showAlertCode"));
      return;
    }

    const searchCity = input.trim();
    const matchedCity = cityList?.find(
      (c) =>
        c.toLocaleLowerCase().trim() === searchCity.toLocaleLowerCase().trim(),
    );

    if (searchCity && !matchedCity) {
      toast.error(t("showAlertCity", { searchCity, formattedCountry }));
      setSearchText("");
      return;
    }

    // Empty input means search the whole country
    const location = matchedCity ?? country;
    if (matchedCity) {
      setSearchText(matchedCity);
    } else {
      setSearchText("");
    }

    try {
      await getHubberProfiles(selectedIcons, location);
      // setSearchText("");
      navigate("/profiles");
    } catch (err) {
      console.error(err);
      // toast.error(t("searchFailed")); // add this key to your translations
    }
  };

  return (
    <SearchContext.Provider
      value={{
        selectedIcons,
        setSelectedIcons,
        toggleChosenIcons,
        getSearchCity,
        searchText,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
