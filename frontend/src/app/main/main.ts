import { CommonModule } from '@angular/common';
import { Component, AfterViewInit} from '@angular/core';


@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.scss', // Usa .scss mi raccomando!
})
export class Main implements AfterViewInit {
  
  events = [
    { 
      title: 'Neon Chaos', 
      badge: 'OGNI VENERDÌ', 
      videoSrc: 'assets/videos/just.mp4', 
      description: 'Hip-Hop, R&B e fiumi di champagne sotto le luci al neon.', 
      buttonText: 'Tickets' 
    },
    { 
      title: 'La Dolce Vita', 
      badge: 'OGNI SABATO', 
      videoSrc: 'assets/videos/pine.mp4', 
      description: 'Il party di punta. Indossa il tuo vestito migliore, il resto è storia.', 
      buttonText: 'Tickets' 
    },
    { 
      title: 'Secret Room', 
      badge: 'SPECIAL EVENT', 
      videoSrc: 'assets/videos/pine-oro.mp4', 
      description: 'Accesso solo su invito o tavolo VIP. House & Techno vibes.', 
      buttonText: 'Request Access' 
    }
  ];

  ngAfterViewInit() {
    // Forza il play dei video dopo che la vista è inizializzata
    setTimeout(() => {
      const videos = document.querySelectorAll('video');
      videos.forEach(video => {
        video.play().catch(err => console.log('Autoplay blocked:', err));
      });
    }, 1000); // Ritardo per assicurarsi che i video siano caricati
  }

  getStatusClass(status: string) {
    if (status === 'Available') return 'badge-available';
    if (status === 'Warning') return 'badge-warning';
    if (status === 'Sold Out') return 'badge-soldout';
    return '';
  }
}