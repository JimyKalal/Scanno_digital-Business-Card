# Scanno Tool: Phase-Wise Execution Guide

This document outlines the end-to-end execution flow of the Scanno Business Card Generator, from environment setup to user-driven card creation.

---

## Phase 1: Environment & Dependency Setup
In this phase, the local environment is prepared with the necessary packages and configurations.

- **Frontend Setup**: 
  - Location: `./` (Root)
  - Execution: `npm install`
  - Purpose: Installs React, Konva, Tailwind CSS, and UI components.
- **Backend Setup**:
  - Location: `./server/`
  - Execution: `npm install`
  - Purpose: Installs Express, PostgreSQL client (`pg`), and environment utilities.
- **Configuration**:
  - File: `.env`
  - Purpose: Defines database credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, etc.).

---

## Phase 2: Database Initialization & Seeding
This phase establishes the relational structure and populates it with master design data.

1. **Migrations**:
   - Tool: `server/db/setup.js`
   - Action: Executes `runMigrations()` to create the schema (Tables: `layouts`, `palettes`, `templates`, `Bcard`).
2. **Data Seeding**:
   - Tool: `server/seed-unified.mjs`
   - Action: Populates the Master Palettes (color tokens), Master Layouts (layer structures), and default Template pairs.
   - Purpose: Ensures the builder has professional presets available on first launch.

---

## Phase 3: Backend API Service Execution
The heart of data persistence and retrieval.

- **Command**: `npm run dev` (inside `/server`)
- **Main Entry**: `server/index.js`
- **Execution Flow**:
  1. Loads environment variables via `dotenv`.
  2. Connects to PostgreSQL using `pg` pool.
  3. Mounts routes (e.g., `/api/templates`, `/api/layouts`, `/api/palettes`).
  4. Services requests for template structures and saved business cards.

---

## Phase 4: Frontend Application Lifecycle
The interactive layer where design happens.

- **Command**: `npm run dev` (inside root)
- **Main Entry**: `src/app/App.tsx`
- **Execution Flow**:
  1. **Initialization**: React app mounts and initializes global state.
  2. **Data Fetching**: Requests available templates and palettes from the Backend API.
  3. **State Management**: `useTemplateState.ts` initializes the canvas state, handling both Portrait and Landscape orientations.
  4. **Canvas Rendering**: Uses `react-konva` to render editable layers based on the selected layout.

---

## Phase 5: User Workflow (Functional Execution)
How a user actually interacts with the tool to generate a card.

1. **Selection**: User picks a template from the sidebar (loads `layout_json` + `palette_json`).
2. **Customization**:
   - User types name/title (updates `TextLayer` fields).
   - User adds social links (populates `LinkGroupLayer`).
   - User modifies colors or swaps palettes.
3. **Internal Processing**: The `useTemplateState` hook maintains a history (Undo/Redo) and applies migrations to ensure legacy layouts remain compatible.
4. **Saving**: User saves the card, which sends a `JSONB` payload of the entire canvas state to the `Bcard` table via the API.
5. **Final Output**: The tool renders the finalized card with a live QR code (vCard format) ready for sharing.

---

## Phase 6: Admin Panel – Template Engineering
The Admin Panel is a low-level control plane for designing the "Blueprints" of the system.

- **Feature: Template Builder**:
  - **Tooling**: Built with `react-konva`, providing absolute pixel control over Text, Shapes, Images (Logos/Avatars), and dynamic Link Groups.
  - **Logic**: Uses `useTemplateState` to manage a dual-state (Portrait + Landscape) configuration within a single JSON cluster.
  - **Alignment**: Implements high-precision alignment tools (Left, Center, Right, etc.) to ensure design consistency.
- **Implementation of "Save Template Pair"**:
  1. **Layout Extraction**: The builder extracts the `layout_json` representing the geometry of both orientations.
  2. **Palette Association**: The admin selects a master color palette (tokens like `PRIMARY`, `BG`, `TEXT`).
  3. **Publishing**: Clicking "Save Template Pair" creates a unique entry in the `layouts` table (JSONB) and then links it to a new `templates` record, making it instantly available for all users.

---

## Phase 7: User Panel – Identity Sync & Management
The User Panel is a high-level identity management system where users bind their data to Scanno designs.

- **Identity Management (My Identity)**:
  - **Field Binding**: Users input personal markers (Name, Bio, Corporation, Contact Info).
  - **Ecosystem Sync**: A dedicated "Connection Ecosystem" allows users to manage an unlimited list of social and professional links.
  - **Avatar/Logo**: Supports high-fidelity image uploads with real-time encoding.
- **Design Management (Card Design)**:
  - **Dynamic Injection**: When a user selects a template, the `DynamicCard` component injects the user's `Identity` data into the template's `Blueprint` layers.
  - **Real-time Synthesis**: Any change to the profile data triggers a re-render of the card preview, showing exactly how the final product will look.
  - **Production Export**: Simulates a high-end "Synthesis" process where vector layers and QR codes are compiled into a final production bundle.
