import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { TextoEscolar } from '../models/TextoEscolar';

@Injectable({
  providedIn: 'root'
})
export class Libroservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "libros";

  lista() {
    return this.http.get<TextoEscolar[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<TextoEscolar>(this.apiurl + "/" + id);
  }

  buscarTitulo(tit: string) {
    return this.http.get<TextoEscolar[]>(this.apiurl + "/titulo/" + tit);
  }

  registrar(obj: any) {
    return this.http.post<TextoEscolar>(this.apiurl, obj);
  }

  actualizar(id: number, obj: any) {
    return this.http.put<TextoEscolar>(this.apiurl + "/" + id, obj);
  }

  eliminar(id: number) {
    return this.http.delete(this.apiurl + "/" + id, { responseType: 'text' });
  }
}
