import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Convenioservice } from '../../services/convenioservice';
import { Colegioservice } from '../../services/colegioservice';
import { ConvenioPrecio } from '../../models/ConvenioPrecio';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { Detalleconvenio } from '../detalleconvenio/detalleconvenio';
import $ from 'jquery';

@Component({
  selector: 'app-principalconvenio',
  imports: [CommonModule],
  templateUrl: './principalconvenio.html',
  styleUrl: './principalconvenio.css'
})
export class Principalconvenio implements OnInit {
  private convenioservice = inject(Convenioservice);
  private colegioservice = inject(Colegioservice);
  private modalService = inject(NgbModal);
  lista = signal<ConvenioPrecio[]>([]);
  colegios = signal<InstitucionEducativa[]>([]);

  ngOnInit(): void {
    this.colegioservice.lista().subscribe({
      next: (data) => {
        this.colegios.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.listar();
  }

  listar() {
    this.convenioservice.lista().subscribe({
      next: (data) => {
        this.lista.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  buscar() {
    let idColegio = Number($("#cboColegio").val());
    if (idColegio == 0) {
      this.listar();
      return;
    }
    this.convenioservice.listarPorColegio(idColegio).subscribe({
      next: (data) => {
        this.lista.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  limpiar() {
    $("#cboColegio").val("0");
    this.listar();
  }

  nuevo() {
    this.abrirDetalle(0);
  }

  editar(id: number) {
    this.abrirDetalle(id);
  }

  abrirDetalle(id: number) {
    const modal = this.modalService.open(Detalleconvenio, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = id;
    modal.result.then(() => {
      this.buscar();
    }, () => { });
  }

  eliminar(obj: ConvenioPrecio) {
    if (confirm("¿Desea eliminar el convenio de " + obj.texto.titulo + " para " + obj.colegio.nombreColegio + "?")) {
      this.convenioservice.eliminar(obj.idConvenio).subscribe({
        next: (data) => {
          alert(data);
          this.buscar();
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }
}
