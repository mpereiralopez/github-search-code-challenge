import { Card, Group, Anchor, Text, Badge } from '@mantine/core';
import { IconStar as IconStarFilled } from '@tabler/icons-react';
import type { RepoCardProps } from '../types';

export const RepoCard = ({ repo }: RepoCardProps) => {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: 'var(--mantine-shadow-lg)' },
        backgroundColor: '#1A1B1E', // Replaced bg-test-card
      }}
    >
      <Group justify="space-between" mb="xs">
        <Anchor href={repo.html_url} target="_blank">
          <Text
            fw={500}
            size="lg"
            c="test-blue"
            style={{ fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
          >
            {repo.name}
          </Text>
        </Anchor>
        {repo.language && (
          <Badge color="test-blue" variant="light" radius="sm">
            {repo.language}
          </Badge>
        )}
      </Group>

      <Text size="sm" c="dimmed" style={{ color: '#909296', flexGrow: 1 }}>
        {repo.description || 'No description provided.'}
      </Text>

      <Group justify="space-between" mt="md" style={{ paddingTop: '1rem', borderTop: '1px solid #373A40' }}>
        <Group gap="xs">
          <IconStarFilled size={18} style={{ color: '#fcc419' }} />
          <Text size="sm" style={{ fontWeight: 500, color: '#fcc419' }}>
            {repo.stargazers_count}
          </Text>
        </Group>
        <Text size="sm" c="dimmed" style={{ color: '#909296' }}>
          By {repo.owner.login}
        </Text>
      </Group>
    </Card>
  );
};
