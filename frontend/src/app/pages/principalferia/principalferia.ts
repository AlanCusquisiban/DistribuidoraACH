import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Feriaservice } from '../../services/feriaservice';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import { Detalleferia } from '../detalleferia/detalleferia';
import $ from 'jquery';

@Component({
  selector: 'app-principalferia',
  imports: [CommonModule],
  templateUrl: './principalferia.html',
  styleUrl: './principalferia.css'
})
export class Principalferia implements OnInit {
  private feriaservice = inject(Feriaservice);
  private modalService = inject(NgbModal);
  todos: FeriaEscolar[] = [];
  lista = signal<FeriaEscolar[]>([]);

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.feriaservice.lista().subscribe({
      next: (data) => {
        this.todos = data;
        this.buscar();
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  buscar() {
    let nombre = String($("#txtbuscar").val() ?? "").trim().toLowerCase();
    let estado = String($("#cboEstado").val() ?? "");
    let resultado = this.todos.filter(f =>
      (nombre == "" || f.nombreFeria.toLowerCase().includes(nombre) || f.colegio.nombreColegio.toLowerCase().includes(nombre)) &&
      (estado == "" || f.estado == estado)
    );
    this.lista.set(resultado);
  }

  limpiar() {
    $("#txtbuscar").val("");
    $("#cboEstado").val("");
    this.buscar();
  }

  nuevo() {
    this.abrirDetalle(0);
  }

  editar(id: number) {
    this.abrirDetalle(id);
  }

  abrirDetalle(id: number) {
    const modal = this.modalService.open(Detalleferia, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = id;
    modal.result.then(() => {
      this.listar();
    }, () => { });
  }

  eliminar(obj: FeriaEscolar) {
    if (confirm("¿Desea eliminar la feria " + obj.nombreFeria + "?")) {
      this.feriaservice.eliminar(obj.idFeria).subscribe({
        next: (data) => {
          alert(data);
          this.listar();
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }
}
