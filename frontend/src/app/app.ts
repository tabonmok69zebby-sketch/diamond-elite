import { Component, AfterViewInit} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import * as AOS from 'aos';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit { // <-- Cambia OnInit con AfterViewInit
  isMobileMenuOpen = false;

  // Usa ngAfterViewInit invece di ngOnInit
  ngAfterViewInit() {
    // Diamo ad Angular 100 millisecondi per renderizzare l'HTML del Main
    setTimeout(() => {
      AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-in-out-cubic'
      });
      AOS.refresh(); // <-- Questo dice ad AOS di ricalcolare le altezze!
    }, 100);
  }

  toggleMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}