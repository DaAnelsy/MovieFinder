import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Movie, MovieSearchResponse, MovieDetailsResponse } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly API_KEY = 'c05a26fa'; // API key de ejemplo - reemplaza con la tuya
  private readonly BASE_URL = 'https://www.omdbapi.com/';

  // Simulamos localStorage con BehaviorSubject
  private favoritesSubject = new BehaviorSubject<Movie[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor(private http: HttpClient) {
    // En un proyecto real, cargarías desde localStorage aquí
    // this.loadFavoritesFromStorage();
  }

  searchMovies(title: string, page: number = 1): Observable<MovieSearchResponse> {
    const url = `${this.BASE_URL}?apikey=${this.API_KEY}&s=${title}&page=${page}`;
    return this.http.get<MovieSearchResponse>(url);
  }

  getMovieDetails(imdbID: string): Observable<MovieDetailsResponse> {
    const url = `${this.BASE_URL}?apikey=${this.API_KEY}&i=${imdbID}&plot=full`;
    return this.http.get<MovieDetailsResponse>(url);
  }

  addToFavorites(movie: Movie): void {
    const currentFavorites = this.favoritesSubject.value;
    if (!currentFavorites.find(fav => fav.imdbID === movie.imdbID)) {
      const updatedFavorites = [...currentFavorites, movie];
      this.favoritesSubject.next(updatedFavorites);
      // En proyecto real: localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    }
  }

  removeFromFavorites(imdbID: string): void {
    const currentFavorites = this.favoritesSubject.value;
    const updatedFavorites = currentFavorites.filter(movie => movie.imdbID !== imdbID);
    this.favoritesSubject.next(updatedFavorites);
    // En proyecto real: localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  }

  isFavorite(imdbID: string): boolean {
    return this.favoritesSubject.value.some(movie => movie.imdbID === imdbID);
  }

  getFavorites(): Movie[] {
    return this.favoritesSubject.value;
  }

  // En proyecto real, descomenta esto:
  // private loadFavoritesFromStorage(): void {
  //   const stored = localStorage.getItem('favorites');
  //   if (stored) {
  //     this.favoritesSubject.next(JSON.parse(stored));
  //   }
  // }
}
