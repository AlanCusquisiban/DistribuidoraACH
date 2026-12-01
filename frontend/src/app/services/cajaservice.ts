import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { CajaDiaria } from '../models/CajaDiaria';

@Injectable({
  providedIn: 'root'
})
export class Cajaservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "caja";

  lista() {
    return this.http.get<CajaDiaria[]>(this.apiurl);
  }

  resumen() {
    return this.http.get<any>(this.apiurl + "/resumen");
  }

  cerrar(idUsuario: number, efectivoDeclarado: number) {
    let parametros = {
      idUsuario: idUsuario,
      efectivoDeclarado: efectivoDeclarado
    };
    return this.http.post<CajaDiaria>(this.apiurl + "/cerrar", null, { params: parametros });
  }
}
