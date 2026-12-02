import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Clienteservice } from '../../services/clienteservice';
import { Cliente } from '../../models/Cliente';
import { Detallecliente } from '../detallecliente/detallecliente';
import $ from 'jquery';

@Component({
  selector: 'app-principalcliente',
  imports: [CommonModule],
  templateUrl: './principalcliente.html',
  styleUrl: './principalcliente.css'
})
export class Principalcliente implements OnInit {
  private clienteservice = inject(Clienteservice);
  private modalService = inject(NgbModal);
  lista = signal<Cliente[]>([]);

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.clienteservice.lista().subscribe({
      next: (data) => { this.lista.set(data); },
      error: (err) => { console.log(err.message); }
    });
  }

  buscar() {
    let texto = String($("#txtbuscar").val() ?? "").trim();
    if (texto == "") {
      this.listar();
      return;
    }
    this.clienteservice.buscarNombre(texto).subscribe({
      next: (data) => { this.lista.set(data); },
      error: (err) => { console.log(err.message); }
    });
  }

  limpiar() {
    $("#txtbuscar").val("");
    this.listar();
  }

  nuevo() {
    const modal = this.modalService.open(Detallecliente, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = 0;
    modal.result.then(() => { this.listar(); }, () => { });
  }

  editar(id: number) {
    const modal = this.modalService.open(Detallecliente, { size: 'lg', backdrop: 'static' });
    modal.componentInstance.id = id;
    modal.result.then(() => { this.listar(); }, () => { });
  }

  eliminar(item: Cliente) {
    if (item.idCliente == 1) {
      alert("No se puede eliminar el cliente genérico CLIENTES VARIOS");
      return;
    }
    if (confirm("¿Desea eliminar al cliente " + item.nombreRazonSocial + "?")) {
      this.clienteservice.eliminar(item.idCliente).subscribe({
        next: () => { this.listar(); },
        error: (err) => { console.log(err.message); }
      });
    }
  }
}