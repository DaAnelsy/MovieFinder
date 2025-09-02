import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movie-search',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: './movie-search.component.html',
  styleUrls: ['./movie-search.component.css']
})
export class MovieSearchComponent {
  searchTerm: string = '';
  movies: Movie[] = [];
  loading: boolean = false;
  error: string = '';
  currentPage: number = 1;
  totalResults: number = 0;
  viewMode: 'grid' | 'carousel' = 'grid';

  constructor(private movieService: MovieService) {}

  onSearch(): void {
    if (this.searchTerm.trim()) {
      this.loading = true;
      this.error = '';
      this.currentPage = 1;

      this.movieService.searchMovies(this.searchTerm, this.currentPage).subscribe({
        next: (response) => {
          if (response.Response === 'True') {
            this.movies = response.Search || [];
            this.totalResults = parseInt(response.totalResults);
            this.loadMovieDetails();
          } else {
            this.error = 'No se encontraron películas';
            this.movies = [];
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error al buscar películas';
          this.loading = false;
        }
      });
    }
  }

  private loadMovieDetails(): void {
    this.movies.forEach((movie, index) => {
      this.movieService.getMovieDetails(movie.imdbID).subscribe({
        next: (details) => {
          if (details.Response === 'True') {
            this.movies[index] = { ...movie, ...details };
          }
        }
      });
    });
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'carousel' : 'grid';
  }

  loadMore(): void {
    if (this.currentPage * 10 < this.totalResults) {
      this.currentPage++;
      this.movieService.searchMovies(this.searchTerm, this.currentPage).subscribe({
        next: (response) => {
          if (response.Response === 'True') {
            this.movies = [...this.movies, ...response.Search];
            this.loadMovieDetails();
          }
        }
      });
    }
  }
}
