import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { Venta } from '../models/Venta';
import { DetalleVenta } from '../models/DetalleVenta';

@Injectable({
  providedIn: 'root'
})
export class Ventaservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "ventas";

  lista() {
    return this.http.get<Venta[]>(this.apiurl);
  }

  detalles(id: number) {
    return this.http.get<DetalleVenta[]>(this.apiurl + "/" + id + "/detalles");
  }

  registrar(obj: any) {
    return this.http.post<Venta>(this.apiurl + "/registrar", obj);
  }

  resumen() {
    return this.http.get<any>(this.apiurl + "/resumen");
  }

  obtenerPendientes() {
    let dato = localStorage.getItem("ventasPendientes");
    if (dato == null) {
      return [];
    }
    return JSON.parse(dato);
  }

  guardarPendiente(obj: any) {
    let pendientes = this.obtenerPendientes();
    obj.fechaRegistro = new Date().toISOString();
    pendientes.push(obj);
    localStorage.setItem("ventasPendientes", JSON.stringify(pendientes));
  }

  actualizarPendientes(pendientes: any[]) {
    if (pendientes.length == 0) {
      localStorage.removeItem("ventasPendientes");
    } else {
      localStorage.setItem("ventasPendientes", JSON.stringify(pendientes));
    }
  }
}
