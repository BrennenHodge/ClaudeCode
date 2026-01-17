# Daily Wins Tracker

A beautiful React application to track and celebrate your daily achievements and progress.

## Features

- **Add, Edit, and Delete Wins**: Full CRUD operations to manage your daily wins
- **Date-based Organization**: View wins organized by date with calendar functionality
- **Categories & Tags**: Organize wins using categories and tags for better organization
- **Search & Filter**: Powerful search and filtering capabilities to find specific wins
- **Two View Modes**:
  - List View: See all your wins in a chronological list
  - Calendar View: View wins grouped by date
- **Local Storage**: All your wins are saved locally in your browser
- **Responsive Design**: Works beautifully on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ClaudeCode
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Adding a Win

1. Fill out the form in the left sidebar
2. Enter a title (required)
3. Optionally add:
   - Date (defaults to today)
   - Category (e.g., Work, Personal, Health)
   - Description
   - Tags (comma-separated)
4. Click "Add Win"

### Editing a Win

1. Click the "Edit" button on any win
2. The form will populate with the win's data
3. Make your changes
4. Click "Update Win"

### Filtering Wins

- Use the search bar to search by title, description, or tags
- Select a category from the dropdown to filter by category
- Choose a date to see wins from that specific day
- Switch between List View and Calendar View using the toggle buttons

### Deleting a Win

Click the "Delete" button on any win and confirm the deletion.

## Tech Stack

- **React**: UI framework
- **Vite**: Build tool and development server
- **CSS3**: Styling with modern CSS features
- **Local Storage**: Data persistence

## Project Structure

```
src/
├── components/
│   ├── WinForm.jsx      # Form for adding/editing wins
│   ├── WinList.jsx      # List view of all wins
│   ├── WinItem.jsx      # Individual win card
│   ├── SearchFilter.jsx # Search and filter controls
│   └── DateView.jsx     # Calendar/date-grouped view
├── App.jsx              # Main application component
├── App.css              # Application styles
├── main.jsx             # Application entry point
└── index.css            # Global styles
```

## Building for Production

```bash
npm run build
```

This will create a `dist` folder with optimized production files.

## Preview Production Build

```bash
npm run preview
```

## License

MIT

## Contributing

Contributions are welcome! Feel free to submit a pull request.
