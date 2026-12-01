import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Authservice } from '../../services/authservice';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  private authservice = inject(Authservice);
  sesion = this.authservice.obtenerSesion();
}
