import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Convenioservice } from '../../services/convenioservice';
import { Colegioservice } from '../../services/colegioservice';
import { Libroservice } from '../../services/libroservice';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { TextoEscolar } from '../../models/TextoEscolar';
import { ConvenioPrecio } from '../../models/ConvenioPrecio';
import $ from 'jquery';

@Component({
  selector: 'app-detalleconvenio',
  imports: [CommonModule],
  templateUrl: './detalleconvenio.html',
  styleUrl: './detalleconvenio.css'
})
export class Detalleconvenio implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private convenioservice = inject(Convenioservice);
  private colegioservice = inject(Colegioservice);
  private libroservice = inject(Libroservice);
  colegios = signal<InstitucionEducativa[]>([]);
  libros = signal<TextoEscolar[]>([]);
  convenio = signal<ConvenioPrecio | null>(null);
  precioBase = signal(0);

  ngOnInit(): void {
    this.colegioservice.lista().subscribe({
      next: (data) => {
        this.colegios.set(data.filter(c => c.estado == 1));
      }
    });
    this.libroservice.lista().subscribe({
      next: (data) => {
        this.libros.set(data.filter(l => l.estado == 1));
      }
    });

    if (this.id != 0) {
      this.convenioservice.obtener(this.id).subscribe({
        next: (data) => {
          this.convenio.set(data);
          this.precioBase.set(data.texto.precioBase);
          $("#precioAcordado").val(data.precioAcordado);
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  cambiarLibro() {
    let idTexto = Number($("#idTexto").val());
    let libro = this.libros().find(l => l.idTexto == idTexto);
    if (libro != null) {
      this.precioBase.set(libro.precioBase);
    } else {
      this.precioBase.set(0);
    }
  }

  guardar() {
    let idColegio = Number($("#idColegio").val());
    let idTexto = Number($("#idTexto").val());
    let precio = Number($("#precioAcordado").val());

    if (idColegio == 0 || idTexto == 0) {
      alert("Seleccione el colegio y el libro");
      return;
    }
    if (precio <= 0) {
      alert("Ingrese un precio válido");
      return;
    }

    let obj = {
      colegio: { idColegio: idColegio },
      texto: { idTexto: idTexto },
      precioAcordado: precio
    };

    this.convenioservice.buscarPrecio(idColegio, idTexto).subscribe({
      next: (data) => {
        if (data != null && data.idConvenio != this.id) {
          alert("Ya existe un convenio para este colegio y libro");
          return;
        }
        if (this.id == 0) {
          this.convenioservice.registrar(obj).subscribe({
            next: () => {
              alert("Convenio registrado");
              this.activeModal.close("ok");
            },
            error: (err) => {
              console.log(err.message);
            }
          });
        } else {
          this.convenioservice.actualizar(this.id, obj).subscribe({
            next: () => {
              alert("Convenio actualizado");
              this.activeModal.close("ok");
            },
            error: (err) => {
              console.log(err.message);
            }
          });
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }
}
