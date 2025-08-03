import React from 'react';
import RepoSearchPage from './pages/RepoSearchPage';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css';

// Define the Test theme
const testTheme = createTheme({
  fontFamily: 'Inter, sans-serif',
  primaryColor: 'test-blue',
  colors: {
    'test-blue': [
      '#e3f1ff',
      '#c5d8ff',
      '#9dc0ff',
      '#70a7ff',
      '#408eff',
      '#0070ff',
      '#005ed9',
      '#004aa6',
      '#003573',
      '#002040',
    ],
    dark: [
      '#C1C2C5',
      '#A6A7AB',
      '#909296',
      '#5C5F66',
      '#373A40',
      '#2C2E33',
      '#25262B',
      '#1A1B1E',
      '#141517',
      '#101113',
    ],
  },
});

const App: React.FC = () => {
  return (
    <MantineProvider theme={testTheme}>
      <div className="app-container">
        <RepoSearchPage />
      </div>
    </MantineProvider>
  );
};

export default App;
