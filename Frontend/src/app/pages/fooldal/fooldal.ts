import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-fooldal',
  styleUrl: './fooldal.css',
  templateUrl: './fooldal.html',
})
export class Fooldal {
  animals = [
    { img: '/placeholder.jpg', name: 'Bodri' },
    { img: '/fooldal/eszter.jpg', name: 'Cirmi' },
    { img: '/fooldal/dog.jpg', name: 'Rex' }
  ];

  currentIndex: number = 0;

  plusSlides(n: number): void {
    this.currentIndex += n;

    if (this.currentIndex >= this.animals.length) {
      this.currentIndex = 0;
    }
    
    if (this.currentIndex < 0) {
      this.currentIndex = this.animals.length - 1;
    }
  }
}