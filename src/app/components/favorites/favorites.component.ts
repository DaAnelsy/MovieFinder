import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';
import { Observable } from 'rxjs';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  favorites$: Observable<Movie[]>;

  constructor(private movieService: MovieService) {
    this.favorites$ = this.movieService.favorites$;
  }

  ngOnInit(): void {}

  clearAllFavorites(): void {
    const favorites = this.movieService.getFavorites();
    favorites.forEach(movie => {
      this.movieService.removeFromFavorites(movie.imdbID);
    });
  }
}
