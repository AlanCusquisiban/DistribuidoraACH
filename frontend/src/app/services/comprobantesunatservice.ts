import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { ComprobanteElectronico } from '../models/ComprobanteElectronico';
import { ComprobanteDetalle } from '../models/ComprobanteDetalle';

@Injectable({
  providedIn: 'root'
})
export class Comprobantesunatservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "comprobantes";

  lista() {
    return this.http.get<ComprobanteElectronico[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<ComprobanteElectronico>(this.apiurl + "/" + id);
  }

  porVenta(idVenta: number) {
    return this.http.get<ComprobanteElectronico[]>(this.apiurl + "/venta/" + idVenta);
  }

  detalles(idComprobante: number) {
    return this.http.get<ComprobanteDetalle[]>(this.apiurl + "/" + idComprobante + "/detalles");
  }

  emitir(obj: any) {
    return this.http.post<ComprobanteElectronico>(this.apiurl + "/emitir", obj);
  }

  emitirNota(obj: any) {
    return this.http.post<ComprobanteElectronico>(this.apiurl + "/nota", obj);
  }
}