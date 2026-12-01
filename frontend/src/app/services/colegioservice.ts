import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { InstitucionEducativa } from '../models/InstitucionEducativa';

@Injectable({
  providedIn: 'root'
})
export class Colegioservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "colegios";

  lista() {
    return this.http.get<InstitucionEducativa[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<InstitucionEducativa>(this.apiurl + "/" + id);
  }

  buscarNombre(nom: string) {
    return this.http.get<InstitucionEducativa[]>(this.apiurl + "/nombre/" + nom);
  }

  registrar(obj: any) {
    return this.http.post<InstitucionEducativa>(this.apiurl, obj);
  }

  actualizar(id: number, obj: any) {
    return this.http.put<InstitucionEducativa>(this.apiurl + "/" + id, obj);
  }

  eliminar(id: number) {
    return this.http.delete(this.apiurl + "/" + id, { responseType: 'text' });
  }
}
