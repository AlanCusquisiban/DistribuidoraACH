import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';

@Injectable({
  providedIn: 'root'
})
export class Catalogoservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "catalogos";

  tiposComprobante() {
    return this.http.get<any[]>(this.apiurl + "/tipos-comprobante");
  }

  tiposDocumento() {
    return this.http.get<any[]>(this.apiurl + "/tipos-documento");
  }

  unidades() {
    return this.http.get<any[]>(this.apiurl + "/unidades");
  }

  afectaciones() {
    return this.http.get<any[]>(this.apiurl + "/afectaciones");
  }

  motivos(tipo: string) {
    return this.http.get<any[]>(this.apiurl + "/motivos/" + tipo);
  }

  empresa() {
    return this.http.get<any>(this.apiurl + "/empresa");
  }
}