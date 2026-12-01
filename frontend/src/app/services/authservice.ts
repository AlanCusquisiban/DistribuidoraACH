import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { Usuario } from '../models/Usuario';

@Injectable({
  providedIn: 'root'
})
export class Authservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "auth";

  login(datos: any) {
    return this.http.post<any>(this.apiurl + "/login", datos);
  }

  listarUsuarios() {
    return this.http.get<Usuario[]>(this.apiurl + "/usuarios");
  }

  guardarSesion(u: any) {
    if (u.token) {
      localStorage.setItem("token", u.token);
    }
    let sesion = {
      idUsuario: u.idUsuario,
      nombres: u.nombres,
      apellidos: u.apellidos,
      rol: u.rol,
      usuarioLogin: u.usuarioLogin
    };
    localStorage.setItem("sesion", JSON.stringify(sesion));
  }

  obtenerToken() {
    return localStorage.getItem("token");
  }

  obtenerSesion() {
    let dato = localStorage.getItem("sesion");
    if (dato == null) {
      return null;
    }
    return JSON.parse(dato);
  }

  obtenerRol() {
    let sesion = this.obtenerSesion();
    if (sesion == null) {
      return "";
    }
    return sesion.rol;
  }

  cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("sesion");
  }
}