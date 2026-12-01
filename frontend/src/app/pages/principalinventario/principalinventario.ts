import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Inventarioservice } from '../../services/inventarioservice';
import { Feriaservice } from '../../services/feriaservice';
import { Inventario } from '../../models/Inventario';
import { InventarioFeria } from '../../models/InventarioFeria';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import { Detalletransferencia } from '../detalletransferencia/detalletransferencia';
import { Detalledevolucion } from '../detalledevolucion/detalledevolucion';
import $ from 'jquery';

@Component({
  selector: 'app-principalinventario',
  imports: [CommonModule],
  templateUrl: './principalinventario.html',
  styleUrl: './principalinventario.css'
})
export class Principalinventario implements OnInit {
  private inventarioservice = inject(Inventarioservice);
  private feriaservice = inject(Feriaservice);
  private modalService = inject(NgbModal);
  central = signal<Inventario[]>([]);
  stockFerias = signal<InventarioFeria[]>([]);
  ferias = signal<FeriaEscolar[]>([]);

  ngOnInit(): void {
    this.feriaservice.lista().subscribe({
      next: (data) => {
        this.ferias.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.listar();
  }

  listar() {
    this.listarCentral();
    this.listarFerias();
  }

  listarCentral() {
    this.inventarioservice.listaCentral().subscribe({
      next: (data) => {
        this.central.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  listarFerias() {
    let idFeria = Number($("#cboFeria").val() ?? 0);
    if (idFeria == 0) {
      this.inventarioservice.listaFerias().subscribe({
        next: (data) => {
          this.stockFerias.set(data.filter(x => x.stockActual > 0));
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } else {
      this.inventarioservice.listarPorFeria(idFeria).subscribe({
        next: (data) => {
          this.stockFerias.set(data.filter(x => x.stockActual > 0));
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  totalCentral() {
    let total = 0;
    for (let item of this.central()) {
      total = total + item.stockActual;
    }
    return total;
  }

  totalFerias() {
    let total = 0;
    for (let item of this.stockFerias()) {
      total = total + item.stockActual;
    }
    return total;
  }

  transferir(idTexto: number) {
    const modal = this.modalService.open(Detalletransferencia, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = idTexto;
    modal.result.then(() => {
      this.listar();
    }, () => { });
  }

  devolver(idInventarioFeria: number) {
    const modal = this.modalService.open(Detalledevolucion, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = idInventarioFeria;
    modal.result.then(() => {
      this.listar();
    }, () => { });
  }
}
