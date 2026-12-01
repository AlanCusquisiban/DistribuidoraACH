import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Colegioservice } from '../../services/colegioservice';
import $ from 'jquery';

@Component({
  selector: 'app-detallecolegio',
  imports: [CommonModule],
  templateUrl: './detallecolegio.html',
  styleUrl: './detallecolegio.css'
})
export class Detallecolegio implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private colegioservice = inject(Colegioservice);

  ngOnInit(): void {
    if (this.id != 0) {
      this.colegioservice.obtener(this.id).subscribe({
        next: (data) => {
          $("#nombreColegio").val(data.nombreColegio);
          $("#direccion").val(data.direccion);
          $("#contacto").val(data.contacto);
          $("#estado").val(data.estado);
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  guardar() {
    let nombre = String($("#nombreColegio").val()).trim();
    let direccion = String($("#direccion").val()).trim();
    let contacto = String($("#contacto").val()).trim();

    if (nombre == "" || direccion == "" || contacto == "") {
      alert("Complete todos los campos");
      return;
    }

    let obj = {
      nombreColegio: nombre,
      direccion: direccion,
      contacto: contacto,
      estado: Number($("#estado").val())
    };

    if (this.id == 0) {
      this.colegioservice.registrar(obj).subscribe({
        next: () => {
          alert("Colegio registrado");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } else {
      this.colegioservice.actualizar(this.id, obj).subscribe({
        next: () => {
          alert("Colegio actualizado");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }
}
