import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Libroservice } from '../../services/libroservice';
import { Catalogoservice } from '../../services/catalogoservice';
import $ from 'jquery';

@Component({
  selector: 'app-detallelibro',
  imports: [CommonModule],
  templateUrl: './detallelibro.html',
  styleUrl: './detallelibro.css'
})
export class Detallelibro implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private libroservice = inject(Libroservice);
  private catalogoservice = inject(Catalogoservice);

  unidades = signal<any[]>([]);
  afectaciones = signal<any[]>([]);

  ngOnInit(): void {
    this.catalogoservice.unidades().subscribe({
      next: (data) => { this.unidades.set(data); }
    });
    this.catalogoservice.afectaciones().subscribe({
      next: (data) => { this.afectaciones.set(data); }
    });

    if (this.id != 0) {
      this.libroservice.obtener(this.id).subscribe({
        next: (data) => {
          $("#codigoProducto").val(data.codigoProducto ?? "");
          $("#codigoSunat").val(data.codigoSunat ?? "55101500");
          $("#titulo").val(data.titulo);
          $("#editorial").val(data.editorial);
          $("#nivel").val(data.nivel);
          $("#unidadMedida").val(data.unidadMedida ?? "NIU");
          $("#precioBase").val(data.precioBase);
          $("#tipoAfectacionIgv").val(data.tipoAfectacionIgv ?? "20");
          $("#estado").val(data.estado);
        },
        error: (err) => { console.log(err.message); }
      });
    }
  }

  guardar() {
    let codigoProducto = String($("#codigoProducto").val() ?? "").trim();
    let codigoSunat = String($("#codigoSunat").val() ?? "").trim();
    let titulo = String($("#titulo").val() ?? "").trim();
    let editorial = String($("#editorial").val() ?? "").trim();
    let nivel = String($("#nivel").val() ?? "");
    let unidadMedida = String($("#unidadMedida").val() ?? "NIU");
    let precio = Number($("#precioBase").val());
    let tipoAfectacionIgv = String($("#tipoAfectacionIgv").val() ?? "20");

    if (titulo == "" || editorial == "" || nivel == "") {
      alert("Complete todos los campos obligatorios");
      return;
    }
    if (precio <= 0) {
      alert("Ingrese un precio válido");
      return;
    }

    let obj = {
      codigoProducto: codigoProducto,
      codigoSunat: codigoSunat == "" ? "55101500" : codigoSunat,
      titulo: titulo,
      editorial: editorial,
      nivel: nivel,
      unidadMedida: unidadMedida,
      precioBase: precio,
      tipoAfectacionIgv: tipoAfectacionIgv,
      estado: Number($("#estado").val())
    };

    if (this.id == 0) {
      this.libroservice.registrar(obj).subscribe({
        next: () => {
          alert("Libro registrado");
          this.activeModal.close("ok");
        },
        error: (err) => { console.log(err.message); }
      });
    } else {
      this.libroservice.actualizar(this.id, obj).subscribe({
        next: () => {
          alert("Libro actualizado");
          this.activeModal.close("ok");
        },
        error: (err) => { console.log(err.message); }
      });
    }
  }
}