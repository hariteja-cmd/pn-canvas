# Flow-Based Canvas Interface

## Overview

The Flow-Based Canvas Interface is a core feature that visualizes the document generation workflow. It uses `@xyflow/react` (formerly React Flow) to display interactive nodes representing different stages of the workflow (e.g., JD Doc, Candidate Sheet, Offer Pack).

## Components

### `src/components/canvas/DocumentNode.tsx`

- **Type**: Custom React Flow Node.
- **Props**: `DocumentNodeData` (label, type, status).
- **Features**:
  - **Visuals**: Refactored to match new design specs.
    - **Container**: Card-like with border and shadow.
    - **Header**: Distinct header with title, icon, and status dot.
    - **Body**: Functional node body.
    - **Connectors**: Positioned at top-left (input) and bottom-right (output).
  - **States**: Visual feedback for default, hovered, and selected states.
  - **Icons**: Displays icon based on document type (JD, Candidate, Shortlist, Feedback, Offer).
  - **Status**: Visual indication of status (pending, processing, complete).
  - **Content Preview**: Displays a live preview of the document content (headers, paragraphs, lists) directly on the node.

### `src/components/canvas/BlueprintNode.tsx`

- **Type**: Custom React Flow Node.
- **Props**: `data` (blueprint content).
- **Features**:
  - **Visuals**: Matches standard node design with "Blueprint" label and Sparkles icon.
  - **Content**: Displays the generated blueprint text.
  - **Interaction**: Clicking opens the `BlueprintPanel`.

### `src/components/canvas/ImageNode.tsx`

- **Type**: Custom React Flow Node.
- **Props**: `ImageNodeData` (src, label).
- **Features**:
  - Displays an uploaded image.
  - Styled with a border and shadow.

### `src/components/canvas/CanvasToolbar.tsx`

- **Type**: Floating Toolbar Component.
- **Props**: `activeTool`, `onToolChange`, `onUpload`.
- **Features**:
  - **Plus Menu**: Dropdown with "General" (Upload, Ask AI) and "Nodes" (Input, Image, Text, Document, Sheet) options.
  - **Tools**: Select (Arrow) and Hand (Pan) tools.
  - **History**: Undo/Redo buttons.
  - **Styling**: Rounded corners (16px), blue active state.
  - **Functionality**:
    - Tool switching works (updates `activeTool` state).
    - Tool switching works (updates `activeTool` state).
    - Image upload is functional.
    - "Blueprint" tool adds a `BlueprintNode`.

### `src/components/canvas/DocumentPanel.tsx`

- **Type**: Sliding Panel Component.
- **Features**:
  - **Layout**: Right-aligned, 60% width, solid white background.
  - **Editor**: Embeds `DocumentEditor` (EditorJS) for rich text editing.
  - **Toolbar**: Formatting tools (Bold, Italic, Align, List).
  - **Interaction**: Updates `DocumentNode` content in real-time.

### `src/components/canvas/BlueprintPanel.tsx`

- **Type**: Double Sliding Panel Component.
- **Features**:
  - **Layout**: Right-aligned, 80% width, split view (1/3 Blueprint, 2/3 Document).
  - **Left Pane**: Editable blueprint text.
  - **Right Pane**: Connected document editor.
  - **Interaction**: Allows simultaneous editing of blueprint and document.

### `src/components/canvas/FlowCanvas.tsx`

- **Type**: Main Canvas Component.
- **Features**:
  - Initializes the `ReactFlow` instance.
  - Registers `DocumentNode` and `ImageNode` as custom node types.
  - **Mock Logic**:
  - **Mock Logic**:
    - `generateHiringFlow`: "Hire an SDE-1" workflow.
    - `generateSmartNotificationsFlow`: "Smart Notifications" workflow (10 nodes, rich content).
  - **Interactivity**:
    - Handles node and edge state.
    - Manages `activeTool` state (select/hand).
    - Handles image uploads via `handleUpload`.
    - Supports edge deletion (Backspace/Delete) and reconnection.
    - **Styling**: Edges are straight, solid gray lines (not animated).
  - **Toolbar**: Renders `CanvasToolbar` internally.

## Pages

### `src/app/canvas/[id]/page.tsx`

- **Route**: `/canvas/[id]`
- **Features**:
  - Hosts the `FlowCanvas`.
  - Displays the header with the space title (from prompt) and a Share button.
  - Receives `prompt` via query parameters to trigger flow generation.

### `src/app/new/page.tsx`

- **Features**:
  - The entry point for creating a new space.
  - "Create" button redirects to `/canvas/[random-id]?prompt=...`.

### `src/app/page.tsx`

- **Features**:
  - Home screen with project cards.
  - "Feature Development" cards link to `/canvas/[id]?prompt=Feature%20Development`.

## Data Flow

1.  User enters a prompt in `/new` OR clicks a card in `/`.
2.  App redirects to `/canvas/[id]` with the prompt.
3.  `FlowCanvas` reads the prompt and generates the initial nodes and edges (mocked).
4.  **Toolbar Interaction**:
    - User selects a tool -> `activeTool` state updates -> React Flow props (`panOnDrag`, `selectionOnDrag`) update.
    - User uploads an image -> `handleUpload` reads file -> New `ImageNode` added to `nodes` state.

## Future Improvements

- Replace mock logic with actual backend API calls.
- Implement real-time status updates for nodes.
- Add click handlers to nodes to open the respective documents.
- Implement "Ask AI" and other node types from the menu.
- Enable Undo/Redo functionality.
