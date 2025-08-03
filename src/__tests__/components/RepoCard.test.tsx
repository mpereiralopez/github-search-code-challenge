// Unit tests for the RepoCard component.

import { render, screen } from '@testing-library/react';
import { RepoCard } from '../../components/RepoCard';
import { MantineProvider } from '@mantine/core';
import type { Repository } from '../../types';

import '@testing-library/jest-dom';

const mockRepo: Repository = {
  id: 1,
  name: 'test-repo',
  full_name: 'test-user/test-repo',
  owner: {
    login: 'test-user',
  },
  html_url: 'https://github.com/test-user/test-repo',
  description: 'This is a test repository.',
  stargazers_count: 42,
  language: 'TypeScript',
};

describe('RepoCard', () => {
  it('renders correctly with all props', () => {
    render(
      <MantineProvider>
        <RepoCard repo={mockRepo} />
      </MantineProvider>
    );

    expect(screen.getByText('test-repo')).toBeInTheDocument();
    expect(screen.getByText('This is a test repository.')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('By test-user')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://github.com/test-user/test-repo');
  });

  it('renders correctly with no description', () => {
    const repoWithoutDescription = { ...mockRepo, description: null };
    render(
      <MantineProvider>
        <RepoCard repo={repoWithoutDescription} />
      </MantineProvider>
    );

    expect(screen.getByText('No description provided.')).toBeInTheDocument();
  });
});
