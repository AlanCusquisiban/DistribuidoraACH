import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../configuracion/appsettings';
import { Cliente } from '../models/Cliente';

@Injectable({
  providedIn: 'root'
})
export class Clienteservice {
  private http = inject(HttpClient);
  private apiurl: string = appsettings.apiurl + "clientes";

  lista() {
    return this.http.get<Cliente[]>(this.apiurl);
  }

  obtener(id: number) {
    return this.http.get<Cliente>(this.apiurl + "/" + id);
  }

  buscarNombre(nom: string) {
    return this.http.get<Cliente[]>(this.apiurl + "/nombre/" + nom);
  }

  buscarDocumento(doc: string) {
    return this.http.get<Cliente>(this.apiurl + "/documento/" + doc);
  }

  registrar(obj: any) {
    return this.http.post<Cliente>(this.apiurl, obj);
  }

  actualizar(id: number, obj: any) {
    return this.http.put<Cliente>(this.apiurl + "/" + id, obj);
  }

  eliminar(id: number) {
    return this.http.delete(this.apiurl + "/" + id, { responseType: 'text' });
  }
}