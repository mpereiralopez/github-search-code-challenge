export interface Repository {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
  };
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
}

export interface GitHubApiResponse {
  total_count: number;
  items: Repository[];
}

export interface UseGitHubSearchState {
  data: Repository[] | null;
  loading: boolean;
  error: string | null;
  totalCount: number;
  currentPage: number;
  setPage: (page: number) => void;
  search: (query: string, sort: string | null, languages: string[]) => void;
}

export interface SearchRepositoriesParams {
  q: string;
  sort: string | null;
  languages: string[];
  page: number;
  perPage: number;
}

export interface RepoCardProps {
  repo: Repository;
}