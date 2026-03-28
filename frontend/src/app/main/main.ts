import { CommonModule } from '@angular/common';
import { Component} from '@angular/core';


@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.scss', // Usa .scss mi raccomando!
})
export class Main {
  
  events = [
    { title: 'The Gold Party', status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800', clubName: 'Onyx Milano', date: 'Venerdì 23:30', description: 'La serata più esclusiva di Milano.' },
    { title: 'Secret Room', status: 'Warning', imageUrl: 'https://images.unsplash.com/photo-1574096079513-d8259312b78a?w=800', clubName: 'Vault 54', date: 'Sabato 00:00', description: 'Accesso solo con parola d\'ordine.' },
    { title: 'Closing Season', status: 'Sold Out', imageUrl: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800', clubName: 'Aura Club', date: 'Domenica 23:00', description: 'L\'ultimo grande evento della stagione.' }
  ];

  getStatusClass(status: string) {
    if (status === 'Available') return 'badge-available';
    if (status === 'Warning') return 'badge-warning';
    if (status === 'Sold Out') return 'badge-soldout';
    return '';
  }
}