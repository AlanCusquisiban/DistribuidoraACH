import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { ConvenioPrecio } from '../models/ConvenioPrecio';

@Injectable({
  providedIn: 'root'
})
export class Convenioservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "convenios";

  lista() {
    return this.http.get<ConvenioPrecio[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<ConvenioPrecio>(this.apiurl + "/" + id);
  }

  listarPorColegio(idColegio: number) {
    return this.http.get<ConvenioPrecio[]>(this.apiurl + "/colegio/" + idColegio);
  }

  buscarPrecio(idColegio: number, idTexto: number) {
    return this.http.get<ConvenioPrecio>(this.apiurl + "/precio/" + idColegio + "/" + idTexto);
  }

  registrar(obj: any) {
    return this.http.post<ConvenioPrecio>(this.apiurl, obj);
  }

  actualizar(id: number, obj: any) {
    return this.http.put<ConvenioPrecio>(this.apiurl + "/" + id, obj);
  }

  eliminar(id: number) {
    return this.http.delete(this.apiurl + "/" + id, { responseType: 'text' });
  }
}
