import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.css']
})
export class MovieCardComponent {
  @Input() movie!: Movie;

  constructor(private movieService: MovieService) {}

  get isFavorite(): boolean {
    return this.movieService.isFavorite(this.movie.imdbID);
  }

  toggleFavorite(): void {
    if (this.isFavorite) {
      this.movieService.removeFromFavorites(this.movie.imdbID);
    } else {
      this.movieService.addToFavorites(this.movie);
    }
  }

  get posterUrl(): string {
    return this.movie.Poster && this.movie.Poster !== 'N/A'
      ? this.movie.Poster
      : 'assets/no-poster.png';
  }

  get rating(): number {
    return this.movie.imdbRating ? parseFloat(this.movie.imdbRating) : 0;
  }

  get ratingStars(): number[] {
    const rating = this.rating;
    const stars = Math.round(rating / 2); // Convert 10-point scale to 5 stars
    return Array(5).fill(0).map((_, i) => i < stars ? 1 : 0);
  }
}
