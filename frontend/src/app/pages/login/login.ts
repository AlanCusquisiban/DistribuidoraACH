import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Authservice } from '../../services/authservice';
import $ from 'jquery';

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authservice = inject(Authservice);
  private router = inject(Router);
  mensaje = signal("");

  ingresar() {
    let usuario = $("#usuarioLogin").val();
    let clave = $("#contrasena").val();

    if (usuario == "" || clave == "") {
      this.mensaje.set("Ingrese usuario y contraseña");
      return;
    }

    let datos = {
      usuarioLogin: usuario,
      contrasena: clave
    };

    this.authservice.login(datos).subscribe({
      next: (data) => {
        this.authservice.guardarSesion(data);
        if (data.rol == "ADMINISTRADOR") {
          this.router.navigate(["/dashboard"]);
        } else if (data.rol == "VENDEDOR") {
          this.router.navigate(["/ventas"]);
        } else if (data.rol == "ALMACEN") {
          this.router.navigate(["/inventario"]);
        } else {
          this.router.navigate(["/inicio"]);
        }
      },
      error: (err) => {
        if (err.status == 0) {
          this.mensaje.set("No se pudo conectar con el servidor");
        } else {
          this.mensaje.set("Usuario o contraseña incorrectos");
        }
      }
    });
  }
}
