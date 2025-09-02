export interface Movie {
  id: number;
  title: string;
  director: string;
  releaseYear: number;
  watched: boolean;
  createdAt: Date;
  updatedAt: Date;
}