import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Colegioservice } from '../../services/colegioservice';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { Detallecolegio } from '../detallecolegio/detallecolegio';
import $ from 'jquery';

@Component({
  selector: 'app-principalcolegio',
  imports: [CommonModule],
  templateUrl: './principalcolegio.html',
  styleUrl: './principalcolegio.css'
})
export class Principalcolegio implements OnInit {
  private colegioservice = inject(Colegioservice);
  private modalService = inject(NgbModal);
  lista = signal<InstitucionEducativa[]>([]);

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.colegioservice.lista().subscribe({
      next: (data) => {
        this.lista.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  buscar() {
    let nombre = String($("#txtbuscar").val()).trim();
    if (nombre == "") {
      this.listar();
      return;
    }
    this.colegioservice.buscarNombre(nombre).subscribe({
      next: (data) => {
        this.lista.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  limpiar() {
    $("#txtbuscar").val("");
    this.listar();
  }

  nuevo() {
    this.abrirDetalle(0);
  }

  editar(id: number) {
    this.abrirDetalle(id);
  }

  abrirDetalle(id: number) {
    const modal = this.modalService.open(Detallecolegio, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = id;
    modal.result.then(() => {
      this.listar();
    }, () => { });
  }

  eliminar(obj: InstitucionEducativa) {
    if (confirm("¿Desea eliminar el colegio " + obj.nombreColegio + "?")) {
      this.colegioservice.eliminar(obj.idColegio).subscribe({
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
