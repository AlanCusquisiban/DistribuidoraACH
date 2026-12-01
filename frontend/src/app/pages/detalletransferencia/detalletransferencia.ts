import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Inventarioservice } from '../../services/inventarioservice';
import { Feriaservice } from '../../services/feriaservice';
import { Inventario } from '../../models/Inventario';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import $ from 'jquery';

@Component({
  selector: 'app-detalletransferencia',
  imports: [CommonModule],
  templateUrl: './detalletransferencia.html',
  styleUrl: './detalletransferencia.css'
})
export class Detalletransferencia implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private inventarioservice = inject(Inventarioservice);
  private feriaservice = inject(Feriaservice);
  central = signal<Inventario[]>([]);
  ferias = signal<FeriaEscolar[]>([]);
  stockDisponible = signal(0);

  ngOnInit(): void {
    this.inventarioservice.listaCentral().subscribe({
      next: (data) => {
        this.central.set(data.filter(x => x.stockActual > 0));
        this.mostrarStock(this.id);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.feriaservice.lista().subscribe({
      next: (data) => {
        this.ferias.set(data.filter(f => f.estado != "Finalizada"));
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  cambiarLibro() {
    this.mostrarStock(Number($("#idTexto").val()));
  }

  mostrarStock(idTexto: number) {
    let item = this.central().find(x => x.texto.idTexto == idTexto);
    if (item != null) {
      this.stockDisponible.set(item.stockActual);
    } else {
      this.stockDisponible.set(0);
    }
  }

  guardar() {
    let idTexto = Number($("#idTexto").val());
    let idFeria = Number($("#idFeria").val());
    let cantidad = Number($("#cantidad").val());

    if (idTexto == 0 || idFeria == 0) {
      alert("Seleccione el libro y la feria");
      return;
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      alert("Ingrese una cantidad válida");
      return;
    }
    if (cantidad > this.stockDisponible()) {
      alert("La cantidad supera el stock disponible en almacén central");
      return;
    }

    this.inventarioservice.transferir(idTexto, idFeria, cantidad).subscribe({
      next: (data) => {
        alert(data);
        if (data == "Transferencia realizada") {
          this.activeModal.close("ok");
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }
}
