import axios from "axios";
import { type GitHubApiResponse, type SearchRepositoriesParams } from '../types';

export const searchRepositories = async ({
  q,
  sort,
  languages,
  page,
  perPage,
}: SearchRepositoriesParams): Promise<GitHubApiResponse> => {
  const { data } = await axios.get<GitHubApiResponse>("https://api.github.com/search/repositories", {
    params: {
      q,
      languages,
      perPage,
      page,
      sort,
    },
  });
  return data;
};
