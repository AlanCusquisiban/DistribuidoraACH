import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class Alertaservice {

  exito(mensaje: string, titulo: string = '¡Listo!') {
    return Swal.fire({
      icon: 'success',
      title: titulo,
      text: mensaje,
      confirmButtonText: 'OK',
      confirmButtonColor: '#0d6efd'
    });
  }

  aviso(mensaje: string, titulo: string = 'Atención') {
    return Swal.fire({
      icon: 'warning',
      title: titulo,
      text: mensaje,
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#0d6efd'
    });
  }

  error(mensaje: string, titulo: string = 'Error') {
    return Swal.fire({
      icon: 'error',
      title: titulo,
      text: mensaje,
      confirmButtonText: 'Cerrar',
      confirmButtonColor: '#dc3545'
    });
  }

  confirmar(mensaje: string, titulo: string = '¿Estás seguro?'): Promise<boolean> {
    return Swal.fire({
      icon: 'warning',
      title: titulo,
      text: mensaje,
      showCancelButton: true,
      confirmButtonText: 'Sí, continuar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d'
    }).then((res) => res.isConfirmed);
  }
}