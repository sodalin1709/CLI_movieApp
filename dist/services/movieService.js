import fs from 'fs/promises';
export class MovieService {
    movies = [];
    nextId = 1;
    // create new movie
    addMovie(title, director, releaseYear) {
        const newMovie = {
            id: this.nextId++,
            title,
            director,
            releaseYear,
            watched: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.movies.push(newMovie);
        return newMovie;
    }
    // read all movies
    getAllMovies() {
        return this.movies;
    }
    // read single movie by id
    getMovieById(id) {
        return this.movies.find(m => m.id === id);
    }
    // search for movies by title or director
    searchMovies(query) {
        const lowerCaseQuery = query.toLowerCase();
        return this.movies.filter(movie => movie.title.toLowerCase().includes(lowerCaseQuery) ||
            movie.director.toLowerCase().includes(lowerCaseQuery));
    }
    // update movie's watched status
    toggleWatchedStatus(id) {
        const movie = this.getMovieById(id);
        if (movie) {
            movie.watched = !movie.watched;
            movie.updatedAt = new Date();
            return movie;
        }
        return null;
    }
    // delete a movie
    deleteMovie(id) {
        const initialLength = this.movies.length;
        this.movies = this.movies.filter(m => m.id !== id);
        return this.movies.length < initialLength;
    }
    // export movies to JSON file
    async exportMoviesToJSON(filePath) {
        const jsonString = JSON.stringify(this.movies, null, 2);
        await fs.writeFile(filePath, jsonString, 'utf-8');
    }
}
