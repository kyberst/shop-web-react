# 🎨 Frontend System - React 19 + Clean Architecture + Atomic Design

A high-performance, enterprise-grade E-Commerce & Admin Platform built with **React 19**, **TypeScript**, and **Vite**. The architecture combines **Clean Architecture**, **CQRS (Client-side)**, and **Atomic Design** with strict decoupling and high atomicity.

---

## 🚀 Key Highlights & Tech Stack

- **Framework & Runtime**: React 19, Vite, TypeScript (Strict Mode).
- **Styling**: Tailwind CSS with custom utility definitions.
- **State Management**: Zustand (located in Infrastructure Store layer).
- **Validation Engine**: Ajv JSON Schema validator (in Application / Shared layer).
- **Internationalization (i18n)**: i18next supporting Spanish (`es`) and English (`en`).
- **Icons**: Lucide React.
- **Markdown & Chat**: Custom `MarkdownRenderer` for rich AI responses.
- **Testing**: Vitest + React Testing Library for unit & integration testing.

---

## 🏗️ Clean Architecture & Layering

The application is strictly separated into decoupled, single-responsibility layers:

```
src/
├── app/                     # Bootstrapping, Router, Providers, Guards
├── presentation/            # UI Layer (Atomic Design + Pages)
├── application/             # Use Cases, DTOs, Client Validation
├── domain/                  # Entities, Contracts, Interfaces, Value Objects
├── infrastructure/          # API Repositories, Zustand Stores, Mappers, Storage Services
└── shared/                  # Common Utilities, Http Client, Types, Result Pattern
```

### 1. Domain Layer (`src/domain/`)
The core enterprise boundary. Free of framework dependencies.
- **Entities**: Domain entities (`product.entity.ts`, `user.entity.ts`, `cart-item.entity.ts`, `order.entity.ts`).
- **Repositories**: Abstract contracts for data access (`product.repository.ts`, `auth.repository.ts`, `order.repository.ts`, `user.repository.ts`).
- **Types & Enums**: Core domain enums (`order-status.enum.ts`, `user-role.enum.ts`).

### 2. Application Layer (`src/application/`)
Implements client use cases and orchestrates domain operations.
- **Use Cases**: Isolated use cases (`get-products.use-case.ts`, `send-chat-message.use-case.ts`, `login.use-case.ts`).
- **DTOs**: Formal Request and Response DTOs.
- **Validation**: Client-side Ajv JSON schemas (`product.schema.ts`, `login.schema.ts`).

### 3. Infrastructure Layer (`src/infrastructure/`)
Contains concrete technical implementations.
- **API Repositories**: Concrete API implementations calling backend endpoints (`api-product.repository.ts`, `api-auth.repository.ts`, `api-ai.repository.ts`).
- **Stores**: Zustand state management (`auth.store.ts`, `cart.store.ts`, `product.store.ts`, `toast.store.ts`).
- **Mappers**: Mapping raw backend responses to Domain Entities (`product.mapper.ts`, `user.mapper.ts`).
- **Services**: LocalStorage persistence, logging, and external monitoring integrations.

### 4. Presentation Layer (`src/presentation/`)
Divided into domain modules and Atomic Design hierarchies:
- **Modules**: `store` (Customer Platform), `admin` (Admin Operations & AI Assistant), `identity` (Auth pages), `billing` (Checkout), `shared` (Atoms, Molecules, Organisms, Global Components).
- **Components**: Standardized using **Angular-Style Atomic Decoupling**.

### 5. Shared Kernel (`src/shared/`)
Cross-cutting utilities available to all layers.
- **HTTP**: Centralized `api-client.ts` handling base fetch requests, headers, and token injection.
- **Result Pattern**: `Result<T, E>` and `ApiResult<T>` wrappers for explicit error handling.
- **Errors & Utilities**: Error logger, currency formatters, date utilities, and constants.

---

## 📐 Angular-Style Atomic Decoupling (Component Standard)

To strictly enforce file size limits (< 150 lines) and prevent monolithic UI files, components are split into 3-4 dedicated files:

1. `index.tsx`: **Controller / Orchestrator**. Binds the custom hook logic to the view presentation.
2. `*.view.tsx`: **Pure Presentation**. Renders JSX markup with zero business or state logic.
3. `*.hook.ts`: **Custom Hook Logic**. Manages local state, side effects, event handlers, and store subscriptions.
4. `*.styles.ts` *(optional)*: Specialized styling definitions or Tailwind class groupings.

---

## 📏 Core Architectural Rules

1. **150-Line Limit Rule**: No single file may exceed 150 lines of code. Larger features must be fragmented into atomic sub-components or logic functions.
2. **Zero `any` Policy**: Strict TypeScript types across all interfaces, props, and data flow pipelines.
3. **Result Pattern**: Async and domain operations return `Result<T, E>` rather than throwing unhandled runtime exceptions.
4. **React 19 Features**: Leverages `use()` hook for async resolution, `useActionState`, and `useFormStatus` for form handling.
5. **i18n Compliance**: All hardcoded user-visible text must be localized via `useTranslation()` from `react-i18next`.

---

## 🛠️ Getting Started & Commands

```bash
# Install dependencies
npm install

# Start development server (Port 3000)
npm run dev

# Run linter & TypeScript type check
npm run lint

# Execute Unit & Integration Tests
npm run test

# Production Build
npm run build
```
