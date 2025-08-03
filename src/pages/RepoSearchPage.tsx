import { useState, useMemo } from 'react';
import { Container, Title, Text, Loader, Alert, Flex, Grid, Pagination } from '@mantine/core';
import { SearchBar } from '../components/SearchBar';
import { FilterAndSortControls } from '../components/FilterAndSortControls';
import { IconExclamationCircle } from '@tabler/icons-react';
import { RepoCard } from '../components/RepoCard';
import { useGitHubSearch } from '../hooks/useGitHubSearch';

const RepoSearchPage: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [sortValue, setSortValue] = useState<string | null>(null);
  const [languagesValue, setLanguagesValue] = useState<string[]>([]);
  const { data, loading, error, totalCount, currentPage, setPage, search } = useGitHubSearch();

  const totalPages = useMemo(() => {
    // API limits total results to 1000, so the max pages is 1000 / 30
    return Math.min(Math.ceil(totalCount / 30), 34);
  }, [totalCount]);

  const handleSearch = (newQuery: string) => {
    setInputValue(newQuery);
    search(newQuery, sortValue, languagesValue);
  };

  const handleSortAndFilterChange = () => {
    search(inputValue, sortValue, languagesValue);
  };

  return (
    <Container size="lg">
      <Flex direction="column" align="center" justify="center" gap="xl" style={{ textAlign: 'center' }}>
        <Title order={1} size="h1" fw={700}>
          GitHub Repository Explorer
        </Title>
        <Text size="lg" style={{ maxWidth: '64rem' }}>
          Search for public repositories on GitHub. Enter a keyword and find your next project.
        </Text>
        <SearchBar onSearch={handleSearch} />
      </Flex>
      <div style={{ marginTop: '4rem' }}>
        <FilterAndSortControls
          languagesValue={languagesValue}
          setLanguagesValue={(value) => handleSortAndFilterChange(sortValue, value)}
          sortValue={sortValue}
          setSortValue={(value) => handleSortAndFilterChange(value, languagesValue)}
        />
        {loading && (
          <Flex justify="center" align="center" py="5rem">
            <Loader size="xl" />
          </Flex>
        )}

        {error && (
          <Alert variant="light" color="red" title="Search Error" icon={<IconExclamationCircle />} mt="md">
            {error}
          </Alert>
        )}

        {!loading && !error && data && data.length > 0 && (
          <>
            <Text c="dimmed" size="sm" style={{ textAlign: 'right', marginBottom: '1rem' }}>
              Showing {data.length} of {totalCount} results
            </Text>
            <Grid gutter="xl">
              {data.map((repo) => (
                <Grid.Col span={{ base: 12, md: 6, lg: 4 }} key={repo.id}>
                  <RepoCard repo={repo} />
                </Grid.Col>
              ))}
            </Grid>
            <Flex justify="center" mt="xl">
              <Pagination total={totalPages} value={currentPage} onChange={setPage} size="md" mt="xl" />
            </Flex>
          </>
        )}

        {!loading && !error && data && data.length === 0 && inputValue && (
          <Alert variant="light" color="yellow" title="No results found" icon={<IconExclamationCircle />} mt="md">
            Your search for "{inputValue}" did not match any repositories.
          </Alert>
        )}
      </div>
    </Container>
  );
};

export default RepoSearchPage;
