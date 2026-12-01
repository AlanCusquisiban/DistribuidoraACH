import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Libroservice } from '../../services/libroservice';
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

  ngOnInit(): void {
    if (this.id != 0) {
      this.libroservice.obtener(this.id).subscribe({
        next: (data) => {
          $("#titulo").val(data.titulo);
          $("#editorial").val(data.editorial);
          $("#nivel").val(data.nivel);
          $("#precioBase").val(data.precioBase);
          $("#estado").val(data.estado);
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  guardar() {
    let titulo = String($("#titulo").val()).trim();
    let editorial = String($("#editorial").val()).trim();
    let nivel = String($("#nivel").val());
    let precio = Number($("#precioBase").val());

    if (titulo == "" || editorial == "" || nivel == "") {
      alert("Complete todos los campos");
      return;
    }
    if (precio <= 0) {
      alert("Ingrese un precio válido");
      return;
    }

    let obj = {
      titulo: titulo,
      editorial: editorial,
      nivel: nivel,
      precioBase: precio,
      estado: Number($("#estado").val())
    };

    if (this.id == 0) {
      this.libroservice.registrar(obj).subscribe({
        next: () => {
          alert("Libro registrado");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } else {
      this.libroservice.actualizar(this.id, obj).subscribe({
        next: () => {
          alert("Libro actualizado");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }
}
