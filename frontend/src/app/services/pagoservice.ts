import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { Pago } from '../models/Pago';

@Injectable({
  providedIn: 'root'
})
export class Pagoservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "pagos";

  lista() {
    return this.http.get<Pago[]>(this.apiurl);
  }

  dudosos() {
    return this.http.get<Pago[]>(this.apiurl + "/dudosos");
  }

  aprobar(id: number) {
    return this.http.put<Pago>(this.apiurl + "/aprobar/" + id, null);
  }
}
