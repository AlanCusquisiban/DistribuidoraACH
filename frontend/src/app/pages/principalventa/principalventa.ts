import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Ventaservice } from '../../services/ventaservice';
import { Pagoservice } from '../../services/pagoservice';
import { Authservice } from '../../services/authservice';
import { Venta } from '../../models/Venta';
import { Pago } from '../../models/Pago';
import { Detalleventa } from '../detalleventa/detalleventa';
import $ from 'jquery';

@Component({
  selector: 'app-principalventa',
  imports: [CommonModule],
  templateUrl: './principalventa.html',
  styleUrl: './principalventa.css'
})
export class Principalventa implements OnInit, OnDestroy {
  private ventaservice = inject(Ventaservice);
  private pagoservice = inject(Pagoservice);
  private authservice = inject(Authservice);
  private modalService = inject(NgbModal);
  sesion = this.authservice.obtenerSesion();
  todas: Venta[] = [];
  lista = signal<Venta[]>([]);
  pagos = signal<Pago[]>([]);
  pendientes = signal<any[]>([]);
  enLinea = signal(navigator.onLine);
  sincronizando = signal(false);

  private alConectar = () => {
    this.enLinea.set(true);
    this.sincronizar();
  };

  private alDesconectar = () => {
    this.enLinea.set(false);
  };

  ngOnInit(): void {
    window.addEventListener("online", this.alConectar);
    window.addEventListener("offline", this.alDesconectar);
    this.pendientes.set(this.ventaservice.obtenerPendientes());
    if (navigator.onLine && this.pendientes().length > 0) {
      this.sincronizar();
    } else {
      this.listar();
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener("online", this.alConectar);
    window.removeEventListener("offline", this.alDesconectar);
  }

  listar() {
    this.ventaservice.lista().subscribe({
      next: (data) => {
        this.todas = data.filter(v => v.usuario.idUsuario == this.sesion.idUsuario).sort((a, b) => b.idVenta - a.idVenta);
        this.buscar();
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.pagoservice.lista().subscribe({
      next: (data) => {
        this.pagos.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  buscar() {
    let texto = String($("#txtbuscar").val() ?? "").trim().toLowerCase();
    let fecha = String($("#txtfecha").val() ?? "");
    let resultado = this.todas.filter(v =>
      (texto == "" || v.colegio.nombreColegio.toLowerCase().includes(texto) || String(v.idVenta) == texto) &&
      (fecha == "" || v.fechaVenta.startsWith(fecha))
    );
    this.lista.set(resultado);
  }

  limpiar() {
    $("#txtbuscar").val("");
    $("#txtfecha").val("");
    this.buscar();
  }

  pagoDe(idVenta: number) {
    return this.pagos().find(p => p.venta.idVenta == idVenta);
  }

  totalDelDia() {
    let hoy = new Date().toLocaleDateString("en-CA");
    let suma = 0;
    for (let v of this.todas) {
      if (v.fechaVenta.startsWith(hoy)) {
        suma = suma + v.montoTotal;
      }
    }
    return suma;
  }

  nuevo() {
    const modal = this.modalService.open(Detalleventa, { size: 'xl', backdrop: 'static' });
    modal.componentInstance.id = 0;
    modal.result.then(() => {
      this.pendientes.set(this.ventaservice.obtenerPendientes());
      this.listar();
    }, () => { });
  }

  ver(id: number) {
    const modal = this.modalService.open(Detalleventa, { size: 'lg' });
    modal.componentInstance.id = id;
  }

  sincronizar() {
    let cola = this.ventaservice.obtenerPendientes();
    if (cola.length == 0 || this.sincronizando()) {
      return;
    }
    this.sincronizando.set(true);
    this.enviarPendiente(cola, 0, 0);
  }

  enviarPendiente(cola: any[], indice: number, enviadas: number) {
    if (indice >= cola.length) {
      this.terminarSincronizacion(cola, enviadas);
      return;
    }
    let item = cola[indice];
    let obj = {
      idColegio: item.idColegio,
      idUsuario: item.idUsuario,
      idFeria: item.idFeria,
      metodoPago: item.metodoPago,
      codigoOperacion: item.codigoOperacion,
      estadoPago: item.estadoPago,
      items: item.items
    };
    this.ventaservice.registrar(obj).subscribe({
      next: () => {
        cola.splice(indice, 1);
        this.ventaservice.actualizarPendientes(cola);
        this.enviarPendiente(cola, indice, enviadas + 1);
      },
      error: (err) => {
        if (err.status == 0) {
          this.terminarSincronizacion(cola, enviadas);
          return;
        }
        item.error = err.error;
        this.ventaservice.actualizarPendientes(cola);
        this.enviarPendiente(cola, indice + 1, enviadas);
      }
    });
  }

  terminarSincronizacion(cola: any[], enviadas: number) {
    this.sincronizando.set(false);
    this.pendientes.set([...cola]);
    if (enviadas > 0) {
      alert("Se sincronizaron " + enviadas + " venta(s) pendiente(s)");
    }
    this.listar();
  }

  descartar(indice: number) {
    if (confirm("¿Desea descartar esta venta pendiente?")) {
      let cola = this.ventaservice.obtenerPendientes();
      cola.splice(indice, 1);
      this.ventaservice.actualizarPendientes(cola);
      this.pendientes.set(cola);
    }
  }
}
