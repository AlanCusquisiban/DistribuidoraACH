import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Inventarioservice } from '../../services/inventarioservice';
import { InventarioFeria } from '../../models/InventarioFeria';
import $ from 'jquery';

@Component({
  selector: 'app-detalledevolucion',
  imports: [CommonModule],
  templateUrl: './detalledevolucion.html',
  styleUrl: './detalledevolucion.css'
})
export class Detalledevolucion implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private inventarioservice = inject(Inventarioservice);
  stockFerias = signal<InventarioFeria[]>([]);
  stockDisponible = signal(0);

  ngOnInit(): void {
    this.inventarioservice.listaFerias().subscribe({
      next: (data) => {
        this.stockFerias.set(data.filter(x => x.stockActual > 0));
        this.mostrarStock(this.id);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  cambiarItem() {
    this.mostrarStock(Number($("#idInventarioFeria").val()));
  }

  mostrarStock(idInventarioFeria: number) {
    let item = this.stockFerias().find(x => x.idInventarioFeria == idInventarioFeria);
    if (item != null) {
      this.stockDisponible.set(item.stockActual);
    } else {
      this.stockDisponible.set(0);
    }
  }

  guardar() {
    let idInventarioFeria = Number($("#idInventarioFeria").val());
    let buena = Number($("#cantidadBuena").val());
    let danada = Number($("#cantidadDanada").val());
    let item = this.stockFerias().find(x => x.idInventarioFeria == idInventarioFeria);

    if (item == null) {
      alert("Seleccione la feria y el libro");
      return;
    }
    if (!Number.isInteger(buena) || !Number.isInteger(danada) || buena < 0 || danada < 0) {
      alert("Ingrese cantidades válidas");
      return;
    }
    if (buena + danada == 0) {
      alert("Ingrese al menos una unidad");
      return;
    }
    if (buena + danada > this.stockDisponible()) {
      alert("La cantidad devuelta supera el stock de la feria");
      return;
    }

    this.inventarioservice.devolver(item.texto.idTexto, item.feria.idFeria, buena, danada).subscribe({
      next: (data) => {
        alert(data);
        if (data.startsWith("Devolución registrada")) {
          this.activeModal.close("ok");
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }
}
