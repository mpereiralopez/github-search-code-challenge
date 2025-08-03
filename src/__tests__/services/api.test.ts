// Unit tests for the searchRepositories service function.

import { describe, it, expect, vi } from 'vitest';
import { searchRepositories } from '../../services/api';
import type { GitHubApiResponse } from '../../types';
import axios from 'axios';

// Mock the axios library
vi.mock('axios');
const mockedAxios = axios as vi.Mocked<typeof axios>;

describe('searchRepositories', () => {
  it('should fetch repositories successfully with a query', async () => {
   const mockResponse: GitHubApiResponse = {
      total_count: 1,
      items: [{
        id: 1,
        name: 'test-repo',
        full_name: 'test-user/test-repo',
        owner: { login: 'test-user' },
        html_url: 'url',
        description: 'desc',
        stargazers_count: 10,
        language: 'TypeScript'
      }],
    };

    mockedAxios.get.mockResolvedValueOnce({
      data: mockResponse,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {},
      request: {},
    });

    const result = await searchRepositories({
      q: 'test',
      sort: null,
      languages: [],
      page: 1,
      perPage: 30,
    });

    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories',
      {
        params: {
          languages:[],
          q: 'test',
          page: 1,
          perPage: 30,
          sort: null
        },
      }
    );
    expect(result).toEqual(mockResponse);
  });

  it('should handle sorting correctly', async () => {
    const mockResponse = { total_count: 0, items: [] };
    mockedAxios.get.mockResolvedValueOnce({
      data: mockResponse,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {},
      request: {},
    });

    const result = await searchRepositories({
      q: 'test',
      sort: 'stars',
      languages: [],
      page: 1,
      perPage: 30,
    });

    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories',
      {
        params: {
          q: 'test',
          page: 1,
          perPage: 30,
          languages: [],
          sort: 'stars',
        },
      }
    );
    expect(result).toEqual(mockResponse);
  });

  it('should handle language filtering correctly', async () => {
    const mockResponse = { total_count: 0, items: [] };
    mockedAxios.get.mockResolvedValueOnce({
      data: mockResponse,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {},
      request: {},
    });

    const result = await searchRepositories({
      q: 'test',
      sort: null,
      languages: ['typescript', 'javascript'],
      page: 1,
      perPage: 30,
    });

    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories',
      {
        params: {
          q: 'test',
          page: 1,
          perPage: 30,
          sort: null,
          languages: ['typescript', 'javascript'],
        },
      }
    );
    expect(result).toEqual(mockResponse);
  });

  it('should throw a generic error for a network issue', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network error'));

    await expect(searchRepositories({
      q: 'test',
      sort: null,
      languages: [],
      page: 1,
      perPage: 30,
    })).rejects.toThrowError('Network error');
  });
});