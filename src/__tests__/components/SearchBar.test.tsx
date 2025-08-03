// Unit tests for the SearchBar component.

import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '../../components/SearchBar';
import { MantineProvider } from '@mantine/core';
import '@testing-library/jest-dom';

describe('SearchBar', () => {
  it('renders the search input and button', () => {
    render(
      <MantineProvider>
        <SearchBar onSearch={() => {}} />
      </MantineProvider>
    );
    expect(screen.getByPlaceholderText('Search for repositories...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });

  it('calls onSearch with the input value when the button is clicked', () => {
    const mockOnSearch = vi.fn();
    render(
      <MantineProvider>
        <SearchBar onSearch={mockOnSearch} />
      </MantineProvider>
    );
    const input = screen.getByPlaceholderText('Search for repositories...');
    fireEvent.change(input, { target: { value: 'react' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(mockOnSearch).toHaveBeenCalledWith('react');
  });

  it('calls onSearch with the input value when Enter is pressed', () => {
    const mockOnSearch = vi.fn();
    render(
      <MantineProvider>
        <SearchBar onSearch={mockOnSearch} />
      </MantineProvider>
    );
    const input = screen.getByPlaceholderText('Search for repositories...');
    fireEvent.change(input, { target: { value: 'react' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(mockOnSearch).toHaveBeenCalledWith('react');
  });
});
