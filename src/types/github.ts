// Only the fields the app uses. GitHub returns many more.
export type GithubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  blog: string | null;
  company: string | null;
  email: string | null;
  hireable: boolean | null;
  location: string | null;
  twitter_username: string | null;
};

export type GithubRepo = {
  language: string | null;
};
