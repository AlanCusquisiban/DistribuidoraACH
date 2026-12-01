import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Authservice } from './services/authservice';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private authservice = inject(Authservice);
  private router = inject(Router);
  sesion = signal<any>(null);

  constructor() {
    this.router.events.subscribe((evento) => {
      if (evento instanceof NavigationEnd) {
        this.sesion.set(this.authservice.obtenerSesion());
      }
    });
  }

  salir() {
    this.authservice.cerrarSesion();
    this.sesion.set(null);
    this.router.navigate(["/login"]);
  }
}
