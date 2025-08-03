// Storybook stories for the RepoCard component.

import type { Meta, StoryObj } from '@storybook/react';
import { RepoCard } from './RepoCard';
import { Repository } from '../../types';

const meta: Meta<typeof RepoCard> = {
  title: 'Components/RepoCard',
  component: RepoCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RepoCard>;

const mockRepo: Repository = {
  id: 1,
  name: 'test-api-examples',
  full_name: 'test/test-api-examples',
  owner: {
    login: 'test',
  },
  html_url: 'https://github.com/test/test-api-examples',
  description: 'Example code for using the test API in various languages.',
  stargazers_count: 123,
  language: 'Python',
};

const mockLongDescriptionRepo: Repository = {
  ...mockRepo,
  id: 2,
  name: 'test-trading-bot',
  description:
    'This is a very long and detailed description of an automated trading bot designed specifically for the test exchange. It utilizes various technical analysis indicators and risk management strategies to execute trades automatically. The bot is written in Go and is highly optimized for performance.',
  stargazers_count: 567,
  language: 'Go',
};

export const Default: Story = {
  args: {
    repo: mockRepo,
  },
};

export const LongDescription: Story = {
  args: {
    repo: mockLongDescriptionRepo,
  },
};

export const NoDescription: Story = {
  args: {
    repo: { ...mockRepo, id: 3, description: null },
  },
};
