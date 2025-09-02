import { Movie } from '../models/movie.js'; 
import fs from 'fs/promises'; 

export class MovieService {
  private movies: Movie[] = [];
  private nextId: number = 1;

  // create new movie
  public addMovie(title: string, director: string, releaseYear: number): Movie {
    const newMovie: Movie = {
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
  public getAllMovies(): Movie[] {
    return this.movies;
  }
  
  // read single movie by id
  public getMovieById(id: number): Movie | undefined {
    return this.movies.find(m => m.id === id);
  }

  // search for movies by title or director
  public searchMovies(query: string): Movie[] {
    const lowerCaseQuery = query.toLowerCase();
    return this.movies.filter(
      movie =>
        movie.title.toLowerCase().includes(lowerCaseQuery) ||
        movie.director.toLowerCase().includes(lowerCaseQuery)
    );
  }

  // update movie's watched status
  public toggleWatchedStatus(id: number): Movie | null {
    const movie = this.getMovieById(id);
    if (movie) {
      movie.watched = !movie.watched;
      movie.updatedAt = new Date(); 
      return movie;
    }
    return null;
  }

  // delete a movie
  public deleteMovie(id: number): boolean {
    const initialLength = this.movies.length;
    this.movies = this.movies.filter(m => m.id !== id);
    return this.movies.length < initialLength;
  }

  // export movies to JSON file
  public async exportMoviesToJSON(filePath: string): Promise<void> {
    const jsonString = JSON.stringify(this.movies, null, 2); 
    await fs.writeFile(filePath, jsonString, 'utf-8');
  }
}