import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MovieSearchComponent } from './components/movie-search/movie-search.component';
import { FavoritesComponent } from './components/favorites/favorites.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MovieSearchComponent, FavoritesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'movie-finder';
  currentView: 'search' | 'favorites' = 'search';
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.initCursorEffect();
    }
  }

  ngOnDestroy() {
    if (this.isBrowser && typeof document !== 'undefined') {
      document.removeEventListener('mousemove', this.handleMouseMove);
    }
  }

  switchView(view: 'search' | 'favorites'): void {
    this.currentView = view;
  }

  private handleMouseMove = (e: MouseEvent) => {
    if (this.isBrowser) {
      this.createCursorTrail(e.clientX, e.clientY);
    }
  }

  private initCursorEffect(): void {
    if (this.isBrowser && typeof document !== 'undefined') {
      document.addEventListener('mousemove', this.handleMouseMove);
    }
  }

  private createCursorTrail(x: number, y: number): void {
    if (!this.isBrowser || typeof document === 'undefined') return;

    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';

    document.body.appendChild(trail);

    setTimeout(() => {
      if (trail.parentNode) {
        trail.parentNode.removeChild(trail);
      }
    }, 800);
  }
}
