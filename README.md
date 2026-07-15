# Frontend System - Atomic Design & Clean Architecture

A high-performance React 19 application built with TypeScript, focusing on modularity, testability, and a clear separation of concerns.

## 🏗️ Architecture Layers

### 1. Domain Layer (`src/domain`)
Contains framework-agnostic business entities and repository interfaces.

### 2. Application Layer (`src/application`)
Implements use cases. Logic is organized into custom hooks that interact with repositories or global state.

### 3. Infrastructure Layer (`src/infrastructure`)
Concrete implementations of repositories using `fetch` or Axios, LocalStorage adapters, and third-party integrations.

### 4. Presentation Layer (`src/presentation`)
Organized using **Atomic Design** and **Component Decoupling**:
- **Atoms**: Basic UI units (Button, Input).
- **Molecules**: Combined atoms (FormGroup, SearchBar).
- **Organisms**: Complex blocks (Navbar, ProductGrid).
- **Templates**: Page structures (DashboardLayout).
- **Pages**: Final routes that orchestrate data.

## 📐 Angular-Style Atomic Decoupling

To ensure files stay under the **150-line limit**, every component is split into four distinct files:
- `index.tsx`: The Controller. It imports the hook and the view, binding them together.
- `*.view.tsx`: Pure JSX. Receives props and renders UI. No logic allowed.
- `*.hook.ts`: The Logic. Handles state, effects, and events.
- `*.styles.ts`: The Styles. Uses Tailwind or styled-tokens.

## 📐 Core Principles

- **150-Line Rule**: Absolute limit for all files. If a component grows, it must be fragmented into sub-components or fragments.
- **React 19 Features**: 
  - Extensive use of the `use()` hook for data fetching.
  - **Server Actions** pattern for form submissions.
  - `useOptimistic` for instantaneous UI feedback.
- **Type Safety**: No `any`. Strict TypeScript for all props and data flows.

## 🚀 Folder Structure
```
src/
├── application/    # Use cases & hooks
├── domain/         # Entities & Interfaces
├── infrastructure/ # API Clients & Repositories
├── presentation/   # UI Components (Atoms, Molecules...)
└── shared/         # Common UI, Utils & Hooks
```
