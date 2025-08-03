# GitHub Repository Explorer

This document provides a description of the rational under a code assesment for a Front End position.

## Application Functionality

The application's core functionality is to search on github public api

## Architectural Design

The project's architectural design adheres to a standard component-based paradigm, a choice that enhances both clarity and maintainability. The file and directory structure is organized as follows:

- `src/`: This serves as the root directory for all source code files.

- `src/components/`: This directory is designated for reusable user interface components, such as `SearchBar`, `RepoCard`, and `FilterAndSortControls`. This structure promotes modularity and simplifies the management of the user interface.

- `src/hooks/`: This folder contains custom hooks, including `useGitHubSearch`, which encapsulate complex application logic, such as API calls, state management, and error handling, thereby abstracting it from the component layer.

- `src/services/`: This area is reserved for functions responsible for external API interactions. The `searchRepositories` function, for example, is separated here to maintain a clear division between data fetching and UI logic.

- `src/pages/`: The primary pages of the application, such as `RepoSearchPage.tsx`, are defined within this directory.

- `src/__tests__/`: This directory contains all unit tests for the application's components, hooks, and services, serving to ensure the reliability and integrity of the core logic.

- `src/types.ts`: A centralized file for all TypeScript types and interfaces, which is crucial for enforcing type safety and consistency throughout the application.

---

## Technology Stack

The application's technology stack is comprised of the following key libraries and frameworks:

### React

**Rationale:** React was selected for the development of the user interface. Its component-based paradigm promotes a modular and reusable design, which is essential for developing a logical and scalable user interface.

### Mantine

**Rationale:** Mantine is utilized as the primary UI component library. Its extensive collection of highly customizable and accessible components accelerates the development process and contributes to a consistent and professional user experience.

### Vitest

**Rationale:** Vitest serves as the project's test runner. Its high-speed performance and seamless integration with Vite provide an efficient development environment for creating and executing unit tests for the application's hooks, components, and services.

### Storybook

**Rationale:** Storybook is employed as a dedicated development environment for the UI components. This tool enables the isolated construction and testing of components, facilitating comprehensive documentation and ensuring their correct behavior across various states, independent of the main application.

---

## Deployment and Operation

To initialize and operate the project on a local machine, please follow the subsequent instructions:

1.  **Install Dependencies:**

    ```
    npm install
    ```

2.  **Initiate Development Server:**

    ```
    npm run dev
    ```

    Execution of this command will launch the application at `http://localhost:5173`.

3.  **Execute Unit Tests:**

    ```
    npm run test
    ```

    This command will run all unit tests for the project.

4.  **Launch Storybook:**

    ```
    npm run storybook
    ```

    This action will open the Storybook user interface, where individual components can be viewed and interacted with in an isolated environment.
