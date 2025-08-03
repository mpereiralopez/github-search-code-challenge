// Storybook stories for the FilterAndSortControls component.

import type { Meta, StoryObj } from '@storybook/react';
import { FilterAndSortControls } from './FilterAndSortControls';

const meta: Meta<typeof FilterAndSortControls> = {
  title: 'Components/FilterAndSortControls',
  component: FilterAndSortControls,
  tags: ['autodocs'],
  argTypes: {
    languagesValue: { control: 'array' },
    sortValue: { control: 'select', options: ['stars', 'updated', null] },
    setLanguagesValue: { action: 'setLanguagesValue' },
    setSortValue: { action: 'setSortValue' },
  },
};

export default meta;
type Story = StoryObj<typeof FilterAndSortControls>;

export const Default: Story = {
  args: {
    languagesValue: [],
    sortValue: null,
  },
};

export const WithSelections: Story = {
  args: {
    languagesValue: ['javascript', 'python'],
    sortValue: 'stars',
  },
};
