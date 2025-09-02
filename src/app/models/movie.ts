export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
  Plot?: string;
  imdbRating?: string;
  Genre?: string;
  Director?: string;
  Actors?: string;
  Runtime?: string;
}

export interface MovieSearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

export interface MovieDetailsResponse extends Movie {
  Response: string;
}
