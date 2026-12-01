import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Libroservice } from '../../services/libroservice';
import { TextoEscolar } from '../../models/TextoEscolar';
import { Detallelibro } from '../detallelibro/detallelibro';
import $ from 'jquery';

@Component({
  selector: 'app-principallibro',
  imports: [CommonModule],
  templateUrl: './principallibro.html',
  styleUrl: './principallibro.css'
})
export class Principallibro implements OnInit {
  private libroservice = inject(Libroservice);
  private modalService = inject(NgbModal);
  lista = signal<TextoEscolar[]>([]);

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.libroservice.lista().subscribe({
      next: (data) => {
        this.lista.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  buscar() {
    let titulo = String($("#txtbuscar").val()).trim();
    if (titulo == "") {
      this.listar();
      return;
    }
    this.libroservice.buscarTitulo(titulo).subscribe({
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
    const modal = this.modalService.open(Detallelibro, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = id;
    modal.result.then(() => {
      this.listar();
    }, () => { });
  }

  eliminar(obj: TextoEscolar) {
    if (confirm("¿Desea eliminar el libro " + obj.titulo + "?")) {
      this.libroservice.eliminar(obj.idTexto).subscribe({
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
