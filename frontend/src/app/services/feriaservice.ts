import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { FeriaEscolar } from '../models/FeriaEscolar';

@Injectable({
  providedIn: 'root'
})
export class Feriaservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "ferias";

  lista() {
    return this.http.get<FeriaEscolar[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<FeriaEscolar>(this.apiurl + "/" + id);
  }

  registrar(obj: any) {
    return this.http.post<FeriaEscolar>(this.apiurl, obj);
  }

  actualizar(id: number, obj: any) {
    return this.http.put<FeriaEscolar>(this.apiurl + "/" + id, obj);
  }

  eliminar(id: number) {
    return this.http.delete(this.apiurl + "/" + id, { responseType: 'text' });
  }
}
