import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Feriaservice } from '../../services/feriaservice';
import { Colegioservice } from '../../services/colegioservice';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import $ from 'jquery';

@Component({
  selector: 'app-detalleferia',
  imports: [CommonModule],
  templateUrl: './detalleferia.html',
  styleUrl: './detalleferia.css'
})
export class Detalleferia implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private feriaservice = inject(Feriaservice);
  private colegioservice = inject(Colegioservice);
  colegios = signal<InstitucionEducativa[]>([]);
  feria = signal<FeriaEscolar | null>(null);

  ngOnInit(): void {
    this.colegioservice.lista().subscribe({
      next: (data) => {
        this.colegios.set(data.filter(c => c.estado == 1));
      }
    });

    if (this.id != 0) {
      this.feriaservice.obtener(this.id).subscribe({
        next: (data) => {
          this.feria.set(data);
          $("#nombreFeria").val(data.nombreFeria);
          $("#fechaInicio").val(data.fechaInicio);
          $("#fechaFin").val(data.fechaFin);
          $("#estado").val(data.estado);
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  guardar() {
    let idColegio = Number($("#idColegio").val());
    let nombre = String($("#nombreFeria").val()).trim();
    let inicio = String($("#fechaInicio").val());
    let fin = String($("#fechaFin").val());

    if (idColegio == 0 || nombre == "" || inicio == "" || fin == "") {
      alert("Complete todos los campos");
      return;
    }
    if (fin < inicio) {
      alert("La fecha de fin no puede ser menor a la fecha de inicio");
      return;
    }

    let obj = {
      colegio: { idColegio: idColegio },
      nombreFeria: nombre,
      fechaInicio: inicio,
      fechaFin: fin,
      estado: String($("#estado").val())
    };

    if (this.id == 0) {
      this.feriaservice.registrar(obj).subscribe({
        next: () => {
          alert("Feria registrada");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } else {
      this.feriaservice.actualizar(this.id, obj).subscribe({
        next: () => {
          alert("Feria actualizada");
          this.activeModal.close("ok");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }
}
