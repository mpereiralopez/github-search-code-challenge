import { Grid, MultiSelect, Select } from '@mantine/core';

interface FilterAndSortControlsProps {
  languagesValue: string[];
  setLanguagesValue: (value: string[]) => void;
  sortValue: string | null;
  setSortValue: (value: string | null) => void;
}

export const FilterAndSortControls = ({
  languagesValue,
  setLanguagesValue,
  sortValue,
  setSortValue,
}: FilterAndSortControlsProps) => {
  const languageOptions = [
    'JavaScript',
    'TypeScript',
    'Python',
    'Java',
    'Go',
    'C++',
    'Rust',
    'PHP',
    'Ruby',
    'HTML',
    'CSS',
  ].map((lang) => ({ value: lang.toLowerCase(), label: lang }));

  const sortOptions = [
    { value: 'stars', label: 'Stars' },
    { value: 'updated', label: 'Updated' },
  ];

  return (
    <Grid mx="auto" mb="xl" maw="64rem">
      <Grid.Col span={{ base: 12, md: 6 }}>
        <MultiSelect
          label="Filter by Language"
          placeholder="Select languages"
          data={languageOptions}
          value={languagesValue}
          onChange={setLanguagesValue}
          clearable
        />
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <Select
          label="Sort by"
          placeholder="Sort by"
          data={sortOptions}
          value={sortValue}
          onChange={setSortValue}
          clearable
        />
      </Grid.Col>
    </Grid>
  );
};
