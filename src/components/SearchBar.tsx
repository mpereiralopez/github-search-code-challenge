import { useState } from 'react';
import { Grid, TextInput, Button } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleSearchClick = () => {
    onSearch(inputValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  return (
    <Grid mx="auto" maw="64rem" grow>
      <Grid.Col span={{ base: 12, md: 9 }}>
        <TextInput
          value={inputValue}
          onChange={(event) => setInputValue(event.currentTarget.value)}
          onKeyDown={handleKeyPress}
          placeholder="Search for repositories..."
          size="lg"
          leftSection={<IconSearch size={20} />}
          radius="md"
        />
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 3 }}>
        <Button onClick={handleSearchClick} size="lg" radius="md" fullWidth>
          Search
        </Button>
      </Grid.Col>
    </Grid>
  );
};
