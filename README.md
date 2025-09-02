# Movie Tracker CLI Application

---

## Description

This is a Command-Line Interface (CLI) app for tracking movies, built using TypeScript. It provides CRUD (Create, Read, Update, Delete) functionality, along with features like search and exporting the movie list to a JSON file.

---

## Features

-   **Add a new movie**: Add a movie with a title, director, and release year.
-   **List all movies**: View your entire movie collection with their watched status.
-   **Update a movie**: Toggle a movie's status between "Watched" and "Not Watched".
-   **Delete a movie**: Remove a movie from your list.
-   **Search Functionality**: Search for movies by title or director.
-   **Timestamps**: Automatically records when a movie entry is created and last updated.
-   **Export to JSON**: Save your entire movie list to a `movies.json` file.

---

## Instructions on How to Run the App

### Prerequisites
- Node.js (v18 or newer recommended)
- npm (usually included with Node.js)

### Steps
1.  **Clone the repository:**
    ```bash
    git clone <https://github.com/sodalin1709/CLI_movieApp.git>
    cd <CLI_mini_project>
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the application:**
    ```bash
    npm start
    ```
    This command will first compile the TypeScript code into JavaScript in a `dist` folder and then run the application.

---

## Mini Report

### What I Learned
- Learned to structure TypeScript project using ES Modules, including the necessary configurations in `package.json` and `tsconfig.json`.
- Practiced organizing the code into distinct layers: Models (data structure), Services (business logic), and UI (the `index.ts` entry point).
- Learned to use the `inquirer` library to create a user friendly and interactive command-line interface.

### Challenges Faced
- Resolved `ts-node` execution errors (`ERR_UNKNOWN_FILE_EXTENSION`) by adopting a compile-first workflow instead of direct execution with `ts-node`.
- Implemented type safe error handling in `catch` blocks using `instanceof Error` to prevent potential runtime crashes.

### Future Improvements
- **Data Persistence**: Instead of just exporting, I would implement a feature to automatically save the movie list to `movies.json` on exit and load it back on startup.
- **More Advanced Search**: I would expand the search functionality to filter by release year or watched status.