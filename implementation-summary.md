# Frontend Implementation Summary

This document provides a summary of the frontend implementation for the "Startup Boosters" project.

## 1. Project Overview

This is a [Next.js](https://nextjs.org/) application built with [TypeScript](https://www.typescriptlang.org/). It aims to help users develop their startup ideas through a chat-based interface. The application provides two main modes for idea development: a guided "step-by-step" flow and a "custom" flow where users can choose specific services.

## 2. Technology Stack

- **Framework:** Next.js 16.0.0
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/) components.
- **Form Management:** [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Authentication:** Google OAuth

## 3. Project Structure

The project follows a standard Next.js `app` directory structure.

- `app/`: Contains the main application pages and layouts.
  - `layout.tsx`: The root layout, which includes the `AuthProvider` to provide authentication context to the entire app.
  - `page.tsx`: The main page, which renders the `ChatInterface` component.
  - `api/`: API routes for handling authentication (Google OAuth, profile, logout).
- `components/`: Reusable React components.
  - `chat-interface.tsx`: The core component of the application, managing the chat flow and state.
  - `ui/`: UI components from shadcn/ui.
- `contexts/`: React context providers.
  - `auth-context.tsx`: Provides the authentication context to the application.
- `hooks/`: Custom React hooks.
  - `use-auth.ts`: A hook for managing user authentication state.
- `lib/`: Utility functions and data.
  - `api-client.ts`: An Axios-based API client for making HTTP requests.
  - `auth-utils.ts`: Authentication-related utility functions.
  - `step-flow-data.ts`: Contains the questions and data for the "step-by-step" chat flow.
  - `custom-services-data.ts`: Contains the data for the "custom" service selection flow.
  - `export-utils.ts`: Functions for exporting and sharing conversations.
- `public/`: Static assets like images and logos.
- `types/`: TypeScript type definitions.
  - `api.ts`: Contains type definitions for API responses.

## 4. Core Features

### 4.1. Chat Interface (`components/chat-interface.tsx`)

The `ChatInterface` is the heart of the application. It's a stateful component that manages the entire chat experience.

- **State Management:** It uses the `useState` hook to manage conversations, messages, user input, and the overall state of the chat.
- **Conversation Modes:**
  - **Step-by-Step:** A guided mode that takes the user through a predefined set of questions to develop their business idea. The flow is defined in `lib/step-flow-data.ts`.
  - **Custom:** A flexible mode that allows users to select from a list of services (e.g., "Idea Generation," "Competitor Analysis"). The available services are defined in `lib/custom-services-data.ts`.
- **Message Handling:** It handles sending and receiving messages, including user input and simulated AI responses. It also displays a "typing" indicator to improve the user experience.
- **Report Generation:** At the end of each flow, the application generates a summary report in Markdown format.

### 4.2. Authentication

- **Google OAuth:** The application uses Google OAuth for user authentication. The authentication flow is initiated from the frontend and handled by the API routes in `app/api/auth/google/`.
- **Auth Context:** The `AuthProvider` and `useAuth` hook provide a simple way to access the user's authentication state and profile information throughout the application.

### 4.3. Export and Share

Users can export their conversations in various formats (Markdown, Text, JSON) or share them. The export and share logic is implemented in `lib/export-utils.ts`.

## 5. UI Components

The application uses a combination of custom components and components from the [shadcn/ui](https://ui.shadcn.com/) library. This provides a consistent and modern look and feel. Key custom components include:

- `MessageBubble`: Displays a single chat message.
- `ProgressTracker`: Shows the user's progress in the "step-by-step" flow.
- `QuickReplyButtons`: Provides quick reply options to the user.
- `ServiceSelectionCard`: A card for selecting services in the "custom" flow.
- `ConversationSidebar`: A sidebar for managing multiple conversations.

## 6. API Routes

The API routes are defined in the `app/api/` directory and handle authentication-related tasks:

- `app/api/auth/google/route.ts`: Initiates the Google OAuth flow.
- `app/api/auth/google/callback/route.ts`: Handles the OAuth callback from Google.
- `app/api/auth/profile/route.ts`: Fetches the user's profile information.
- `app/api/auth/logout/route.ts`: Logs the user out.
