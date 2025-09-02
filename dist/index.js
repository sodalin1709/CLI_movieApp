import inquirer from 'inquirer';
import { MovieService } from './services/movieService.js';
// UI helper function
function displayMovieList(movies) {
    console.log('\n--- Your Movie List ---');
    if (movies.length === 0) {
        console.log('Your list is empty. Add a movie to get started!');
    }
    else {
        movies.forEach(movie => {
            const status = movie.watched ? '✅ Watched' : '👀 Not Watched';
            console.log(`${movie.id}: [${status}] "${movie.title}" (${movie.releaseYear}) - Directed by ${movie.director}`);
        });
    }
    console.log('-----------------------\n');
}
function logMessage(message, success = true) {
    const prefix = success ? '✅' : '❌';
    console.log(`\n${prefix} ${message}\n`);
}
// main application logic
class MovieTrackerApp {
    movieService = new MovieService();
    async start() {
        while (true) {
            const { choice } = await inquirer.prompt([
                {
                    type: 'list',
                    name: 'choice',
                    message: 'Movie Tracker Menu',
                    choices: [
                        '1. Add a new movie',
                        '2. List all movies',
                        '3. Toggle watched status',
                        '4. Search for a movie',
                        '5. Delete a movie',
                        new inquirer.Separator(),
                        '6. Export movies to JSON',
                        '7. Exit',
                    ],
                },
            ]);
            switch (choice.split('.')[0]) {
                case '1':
                    await this.handleAddMovie();
                    break;
                case '2':
                    this.handleListMovies();
                    break;
                case '3':
                    await this.handleToggleWatched();
                    break;
                case '4':
                    await this.handleSearchMovies();
                    break;
                case '5':
                    await this.handleDeleteMovie();
                    break;
                case '6':
                    await this.handleExportMovies();
                    break;
                case '7':
                    logMessage('Happy watching!');
                    return;
                default:
                    logMessage('Invalid choice, please try again.', false);
            }
        }
    }
    async handleAddMovie() {
        const answers = await inquirer.prompt([
            { type: 'input', name: 'title', message: 'Enter movie title:' },
            { type: 'input', name: 'director', message: 'Enter director:' },
            { type: 'number', name: 'releaseYear', message: 'Enter release year:', default: new Date().getFullYear() },
        ]);
        const newMovie = this.movieService.addMovie(answers.title, answers.director, answers.releaseYear);
        logMessage(`Added "${newMovie.title}" (ID: ${newMovie.id}) to your list.`);
    }
    handleListMovies() {
        const movies = this.movieService.getAllMovies();
        displayMovieList(movies);
    }
    async handleToggleWatched() {
        const { id } = await inquirer.prompt([{ type: 'number', name: 'id', message: 'Enter the ID of the movie to update:' }]);
        const updatedMovie = this.movieService.toggleWatchedStatus(id);
        if (updatedMovie) {
            logMessage(`"${updatedMovie.title}" status updated to ${updatedMovie.watched ? 'Watched' : 'Not Watched'}.`);
        }
        else {
            logMessage(`Movie with ID ${id} not found.`, false);
        }
    }
    async handleSearchMovies() {
        const { query } = await inquirer.prompt([
            { type: 'input', name: 'query', message: 'Enter title or director to search for:' },
        ]);
        const results = this.movieService.searchMovies(query);
        logMessage(`Found ${results.length} movie(s) matching your search.`);
        displayMovieList(results);
    }
    async handleDeleteMovie() {
        const { id } = await inquirer.prompt([{ type: 'number', name: 'id', message: 'Enter the ID of the movie to delete:' }]);
        const success = this.movieService.deleteMovie(id);
        if (success) {
            logMessage(`Successfully deleted movie with ID ${id}.`);
        }
        else {
            logMessage(`Movie with ID ${id} not found.`, false);
        }
    }
    async handleExportMovies() {
        const filePath = 'movies.json';
        try {
            await this.movieService.exportMoviesToJSON(filePath);
            logMessage(`Successfully exported movie list to ${filePath}`);
        }
        catch (error) {
            if (error instanceof Error) {
                logMessage(`Error exporting file: ${error.message}`, false);
            }
            else {
                logMessage('An unknown error occurred while exporting.', false);
            }
        }
    }
}
// start the application
const app = new MovieTrackerApp();
app.start();
