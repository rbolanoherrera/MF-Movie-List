import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MF-ListMovies');

 movies:any[] = [
    {
      id: 1,
      title: 'La odisea',
      poster: '/movies/movie-La-odisea.png',
      year: 2026
    },
{
      id: 2,
      title: 'Minions y Monstruos',
      poster: '/movies/movie-minions-y-monstruos.png',
      year: 2026
    },
    {
      id: 3,
      title: 'Moana 2',
      poster: '/movies/movie-moana-2.png',
      year: 2026
    },
    {
      id: 4,
      title: 'Spiderman',
      poster: '/movies/movie-spiderman.png',
      year: 2026
    },
    {
      id: 5,
      title: 'Supergril',
      poster: '/movies/movie-supergirl.png',
      year: 2026
    },
    {
      id: 6,
      title: 'Toy Story 5',
      poster: '/movies/movie-toy-story-5.png',
      year: 2026
    },
  ];

  checkAvailability(movieId: number) {
    console.log(`Checking availability for movie with ID: ${movieId}`);
   }

}
