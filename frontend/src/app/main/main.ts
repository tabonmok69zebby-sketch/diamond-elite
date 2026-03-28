import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.scss', // Usa .scss mi raccomando!
})
export class Main implements OnInit {
  
  events = [
    { 
      title: 'PERREO PINETA', 
      badge: 'ESCLUSIVO', 
      videoSrc: 'assets/videos/pine.mp4', 
      description: 'Il party più caliente della città. Reggaeton, trap e vibes latine per una notte indimenticabile.', 
      buttonText: 'PRENOTA' 
    },
    { 
      title: 'UNIVERSITY PATY JUSTME', 
      badge: 'OGNI MARTEDÌ', 
      videoSrc: 'assets/videos/just.mp4', 
      description: 'Il martedì più atteso dagli studenti. Drink speciali e musica per scatenarsi dopo le lezioni.', 
      buttonText: 'PRENOTA' 
    },
    { 
      title: 'SATURDAY PARTY PINETA', 
      badge: 'OGNI SABATO', 
      videoSrc: 'assets/videos/pine-oro.mp4', 
      description: 'Il sabato più esclusivo. Dress code elegante, musica top e un’atmosfera da sogno.', 
      buttonText: 'PRENOTA' 
    }
  ];

  isMobile = false;

  ngOnInit() {
    this.isMobile = window.innerWidth <= 768;
  }

  getStatusClass(status: string) {
    if (status === 'Available') return 'badge-available';
    if (status === 'Warning') return 'badge-warning';
    if (status === 'Sold Out') return 'badge-soldout';
    return '';
  }
}