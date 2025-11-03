# Tasks: Event Discovery Platform

**Input**: Design documents from `/specs/002-event-discovery-platform/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 [P] Update `backend/src/index.ts` to include a `category` field in the `Event` interface and data.
- [X] T002 [P] Create a new `/api/categories` endpoint in `backend/src/index.ts` to return a list of event categories.

---

## Phase 2: User Story 1 - Search for Events (Priority: P1) 🎯 MVP

**Goal**: Allow users to search for events using a search bar.

**Independent Test**: The search functionality can be tested by entering various search queries and verifying that the search results are relevant and accurate.

### Implementation for User Story 1

- [X] T003 [US1] Update the `/api/events` endpoint in `backend/src/index.ts` to accept a search query parameter and filter events.
- [X] T004 [P] [US1] Create a `SearchBar.tsx` component in `party-website/src/`.
- [X] T005 [US1] Add the `SearchBar` component to `party-website/src/Hero.tsx`.
- [X] T006 [US1] Implement the logic in `party-website/src/Content.tsx` to fetch and display search results from the API.

---

## Phase 3: User Story 2 - Browse Events by Category (Priority: P2)

**Goal**: Allow users to browse events by category.

**Independent Test**: The category browsing functionality can be tested by clicking on each category and verifying that the displayed events belong to that category.

### Implementation for User Story 2

- [X] T007 [US2] Update the `/api/events` endpoint in `backend/src/index.ts` to filter events by category.
- [X] T008 [P] [US2] Create a `Categories.tsx` component in `party-website/src/`.
- [X] T009 [US2] Add the `Categories` component to `party-website/src/App.tsx`.
- [X] T010 [US2] Implement the logic in `party-website/src/Content.tsx` to fetch and display events based on the selected category.

---

## Phase 4: User Story 3 - Dark Themed Design (Priority: P3)

**Goal**: Ensure the new components have a dark theme.

**Independent Test**: The dark theme can be tested by visually inspecting the new components in both light and dark modes.

### Implementation for User Story 3

- [X] T011 [P] [US3] Ensure the `SearchBar.tsx` component is styled correctly for both light and dark themes.
- [X] T012 [P] [US3] Ensure the `Categories.tsx` component is styled correctly for both light and dark themes.

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T013 [P] Documentation updates in `specs/002-event-discovery-platform/`.
- [ ] T014 Code cleanup and refactoring.

---

## Dependencies & Execution Order

- **Phase 1 (Setup)**: Can start immediately.
- **Phase 2 (User Story 1)**: Depends on Phase 1 completion.
- **Phase 3 (User Story 2)**: Depends on Phase 1 completion.
- **Phase 4 (User Story 3)**: Depends on Phase 2 and 3 completion.
- **Phase N (Polish)**: Can be done at the end.
