import axios from "axios";
import { t } from "i18next";
import {
  FC,
  ReactNode,
  createContext,
  useCallback,
  useRef,
  useState,
} from "react";
import toast from "react-hot-toast";
import { GithubRepo, GithubUser } from "../types/github";

type GithubProfilesResponse = {
  incomplete_results: boolean;
  items: Array<{
    id: number;
    avatar_url: string;
    events_url: string;
    followers_url: string;
    following_url: string;
    gists_url: string;
    gravatar_id: string;
    html_url: string;
    login: string;
    node_id: string;
    organizations_url: string;
    received_events_url: string;
    repos_url: string;
    score: number;
    site_admin: boolean;
    starred_url: string;
    subscriptions_url: string;
    type: GithubProfilesResponse;
    url: string;
    user_view_type: string;
  }>;
  total_count: number;
};

type FetchContextType = {
  profiles: GithubProfilesResponse;
  profile: Partial<GithubUser>;
  repos: GithubRepo[];
  getHubberProfiles: (selectedIcons: string[], city: string) => Promise<void>;
  getIndividualProfile: (login: string) => Promise<void>;
  getIndividualRepos: (login: string) => Promise<void>;
  loadMoreProfiles: () => Promise<void>;
  hasMore: boolean;
  loadingMore: boolean;
};

const PER_PAGE = 100;

// Exported next to its provider on purpose, this only affects hot reload in dev
// eslint-disable-next-line react-refresh/only-export-components
export const FetchContext = createContext<FetchContextType>({
  profiles: { items: [], total_count: 0, incomplete_results: false },
  profile: {},
  repos: [],
  getHubberProfiles: async () => {},
  getIndividualProfile: async () => {},
  getIndividualRepos: async () => {},
  loadMoreProfiles: async () => {},
  hasMore: false,
  loadingMore: false,
});

export const FetchProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<GithubProfilesResponse>({
    items: [],
    total_count: 0,
    incomplete_results: false,
  });
  const [profile, setProfile] = useState<Partial<GithubUser>>({});
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const lastQuery = useRef("");

  // GitHub never returns more than 1,000 results per search
  const hasMore = page * PER_PAGE < Math.min(profiles.total_count, 1000);

  const getHubberProfiles = async (selectedIcons: string[], city: string) => {
    if (city !== undefined) {
      try {
        const query = `language:${selectedIcons.join("+")}+location:${city}`;
        const res = await axios.get(
          `/api/github/search/users?q=${query}&per_page=${PER_PAGE}`,
        );
        lastQuery.current = query;
        setPage(1);
        // const res = await axios.get(
        //   `/api/github/search/users?q=${query}&per_page=100`,
        // );
        // const res = await axios.get(
        //   `https://api.github.com/search/users?q=${query}`,
        // );

        if (!res.data.items.length || res.data.items === undefined) {
          toast.error(t("noprofilesfound"));
          setProfiles({
            items: [],
            total_count: 0,
            incomplete_results: false,
          });
        } else {
          setProfiles(await res.data);
          return await res.data;
        }
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error(t("fetcherror"));
      }
    }
  };

  // Stable references, so Profile can list them as effect dependencies
  const getIndividualProfile = useCallback(async (login: string) => {
    try {
      const res = await axios.get(`/api/github/users/${login}`);
      // const res = await axios.get(`https://api.github.com/users/${login}`);
      setProfile(await res.data);
      return await res.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        toast.error(t("gitHubLimits"));
      } else {
        console.error("Profile fetch error:", error);
        toast.error(t("profileerror"));
      }
    }
  }, []);

  const getIndividualRepos = useCallback(async (login: string) => {
    try {
      const res = await axios.get(
        `/api/github/users/${login}/repos?per_page=100`,
      );

      setRepos(await res.data);
      return await res.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        toast.error(t("gitHubLimits"));
      } else {
        console.error("Repo fetch error:", error);
        toast.error(t("profileerror"));
      }
    }
  }, []);

  const loadMoreProfiles = async () => {
    if (loadingMore || !hasMore) return;

    const query = lastQuery.current;
    const nextPage = page + 1;
    setLoadingMore(true);

    try {
      const res = await axios.get<GithubProfilesResponse>(
        `/api/github/search/users?q=${query}&per_page=${PER_PAGE}&page=${nextPage}`,
      );

      // Ignore the response if a new search started in the meantime
      if (lastQuery.current !== query) return;

      setProfiles((prev) => {
        const seen = new Set(prev.items.map((p) => p.id));
        return {
          ...res.data,
          items: [
            ...prev.items,
            ...res.data.items.filter((p) => !seen.has(p.id)),
          ],
        };
      });
      setPage(nextPage);
    } catch (error) {
      console.error("Load more error:", error);
      toast.error(t("fetcherror"));
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <FetchContext.Provider
      value={{
        profiles,
        profile,
        repos,
        getHubberProfiles,
        getIndividualProfile,
        getIndividualRepos,
        loadMoreProfiles,
        hasMore,
        loadingMore,
      }}
    >
      {children}
    </FetchContext.Provider>
  );
};
