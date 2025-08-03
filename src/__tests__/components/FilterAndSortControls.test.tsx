// Unit test for the Filters and Sort

import { render, screen, fireEvent } from '@testing-library/react';
import { FilterAndSortControls } from '../../components/FilterAndSortControls';
import { MantineProvider } from '@mantine/core';
import '@testing-library/jest-dom';

describe('FilterAndSortControls', () => {
  it('renders both the MultiSelect and Select components', () => {
    render(
      <MantineProvider>
        <FilterAndSortControls
          languagesValue={[]}
          setLanguagesValue={() => {}}
          sortValue={null}
          setSortValue={() => {}}
        />
      </MantineProvider>
    );
    // Use `getByRole` with a regular expression for the name for a more robust query
    expect(screen.getByPlaceholderText('Select languages')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Sort by')).toBeInTheDocument();
  });

  it('calls setLanguagesValue when a language is selected', () => {
    const mockSetLanguagesValue = vi.fn();
    render(
      <MantineProvider>
        <FilterAndSortControls
          languagesValue={[]}
          setLanguagesValue={mockSetLanguagesValue}
          sortValue={null}
          setSortValue={() => {}}
        />
      </MantineProvider>
    );
    // Find the MultiSelect input and simulate a click
    const multiSelect = screen.getByPlaceholderText('Select languages');
    fireEvent.click(multiSelect);

    // Select an option from the dropdown
    fireEvent.click(screen.getByText('JavaScript'));
    expect(mockSetLanguagesValue).toHaveBeenCalledWith(['javascript']);
  });

  it('calls setSortValue when a sort option is selected', () => {
    const mockSetSortValue = vi.fn();
    render(
      <MantineProvider>
        <FilterAndSortControls
          languagesValue={[]}
          setLanguagesValue={() => {}}
          sortValue={null}
          setSortValue={mockSetSortValue}
        />
      </MantineProvider>
    );
    // Find the Select input and simulate a click
    const select = screen.getByPlaceholderText('Sort by');
    fireEvent.click(select);

    // Select an option from the dropdown
    fireEvent.click(screen.getByText('Stars'));
    expect(mockSetSortValue).toHaveBeenCalledOnce();
  });
});
