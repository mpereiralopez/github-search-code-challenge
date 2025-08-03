import { describe, it, expect, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGitHubSearch } from '../../hooks/useGitHubSearch';
import * as githubService from '../../services/api';
import type { GitHubApiResponse } from '../../types';

// Mock the searchRepositories service
const mockSearchRepositories = vi.spyOn(githubService, 'searchRepositories');

describe('useGitHubSearch', () => {
  it('should return initial state correctly', () => {
    const { result } = renderHook(() => useGitHubSearch());
    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.totalCount).toBe(0);
    expect(result.current.currentPage).toBe(1);
  });

  it('should update page number correctly', async () => {
    const mockResponse: GitHubApiResponse = { total_count: 100, items: [] };
    mockSearchRepositories.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useGitHubSearch());
    result.current.search('test', null, []);
    await waitFor(() => expect(result.current.loading).toBe(false));
    
    // Change page
    result.current.setPage(2);
    await waitFor(() => expect(result.current.currentPage).toBe(2));
    
    // Check if search was called with the new page number
    await waitFor(() => expect(mockSearchRepositories).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2 })
    ));
  });
});