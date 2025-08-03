import { useState, useEffect, useCallback } from 'react';
import { useDebouncedValue } from '@mantine/hooks';
import { searchRepositories } from '../services/api';
import type { UseGitHubSearchState, Repository } from '../types';

export const useGitHubSearch = (): UseGitHubSearchState => {
  const [query, setQuery] = useState<string>('');
  const [sort, setSort] = useState<string | null>(null);
  const [languages, setLanguages] = useState<string[]>([]);
  const [data, setData] = useState<Repository[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [perPage] = useState<number>(30); // Default per_page for GitHub API

  const [debouncedQuery] = useDebouncedValue(query, 500);

  const fetchRepositories = useCallback(async () => {
    if (!debouncedQuery) {
      setData(null);
      setTotalCount(0);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await searchRepositories({
        q: debouncedQuery,
        sort,
        languages,
        page: currentPage,
        perPage,
      });
      setData(result.items);
      // GitHub API limits total_count for search results
      setTotalCount(Math.min(result.total_count, 1000));
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, currentPage, perPage, sort, languages]);

  useEffect(() => {
    fetchRepositories();
  }, [fetchRepositories]);

  const search = useCallback((newQuery: string, newSort: string | null, newLanguages: string[]) => {
    setQuery(newQuery);
    setSort(newSort);
    setLanguages(newLanguages);
    setCurrentPage(1); // Reset to first page on new search
  }, []);

  const setPage = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  return { data, loading, error, totalCount, currentPage, setPage, search };
};