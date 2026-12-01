import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { Inventario } from '../models/Inventario';
import { InventarioFeria } from '../models/InventarioFeria';

@Injectable({
  providedIn: 'root'
})
export class Inventarioservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "inventario";

  listaCentral() {
    return this.http.get<Inventario[]>(this.apiurl);
  }

  listaFerias() {
    return this.http.get<InventarioFeria[]>(this.apiurl + "/ferias");
  }

  listarPorFeria(idFeria: number) {
    return this.http.get<InventarioFeria[]>(this.apiurl + "/feria/" + idFeria);
  }

  transferir(idTexto: number, idFeria: number, cantidad: number) {
    let parametros = {
      idTexto: idTexto,
      idFeria: idFeria,
      cantidad: cantidad
    };
    return this.http.post(this.apiurl + "/transferir", null, { params: parametros, responseType: 'text' });
  }

  devolver(idTexto: number, idFeria: number, cantidadBuena: number, cantidadDanada: number) {
    let parametros = {
      idTexto: idTexto,
      idFeria: idFeria,
      cantidadBuena: cantidadBuena,
      cantidadDanada: cantidadDanada
    };
    return this.http.post(this.apiurl + "/devolver", null, { params: parametros, responseType: 'text' });
  }
}
