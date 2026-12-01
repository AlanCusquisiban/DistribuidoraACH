import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cajaservice } from '../../services/cajaservice';
import { Pagoservice } from '../../services/pagoservice';
import { Authservice } from '../../services/authservice';
import { Comprobanteservice } from '../../services/comprobanteservice';
import { CajaDiaria } from '../../models/CajaDiaria';
import { Pago } from '../../models/Pago';
import $ from 'jquery';

@Component({
  selector: 'app-principalcaja',
  imports: [CommonModule],
  templateUrl: './principalcaja.html',
  styleUrl: './principalcaja.css'
})
export class Principalcaja implements OnInit {
  private cajaservice = inject(Cajaservice);
  private pagoservice = inject(Pagoservice);
  private authservice = inject(Authservice);
  private comprobanteservice = inject(Comprobanteservice);
  sesion = this.authservice.obtenerSesion();
  resumen = signal<any>({ totalEfectivoSistema: 0, totalDigitalCalculado: 0, pagosDudosos: 0 });
  dudosos = signal<Pago[]>([]);
  cierres = signal<CajaDiaria[]>([]);
  descuadre = signal<number | null>(null);

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.cajaservice.resumen().subscribe({
      next: (data) => {
        this.resumen.set(data);
        this.calcularDescuadre();
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.pagoservice.dudosos().subscribe({
      next: (data) => {
        this.dudosos.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
    this.cajaservice.lista().subscribe({
      next: (data) => {
        this.cierres.set(data.sort((a, b) => b.idCaja - a.idCaja));
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  aprobar(p: Pago) {
    if (confirm("¿Confirma que recibió el pago " + p.metodoPago + " con código " + p.codigoOperacion + " por S/ " + Number(p.monto).toFixed(2) + "?")) {
      this.pagoservice.aprobar(p.idPago).subscribe({
        next: () => {
          alert("Pago aprobado");
          this.listar();
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  calcularDescuadre() {
    let valor = String($("#efectivoDeclarado").val() ?? "").trim();
    if (valor == "") {
      this.descuadre.set(null);
      return;
    }
    this.descuadre.set(Number(valor) - Number(this.resumen().totalEfectivoSistema));
  }

  cerrarCaja() {
    let valor = String($("#efectivoDeclarado").val() ?? "").trim();
    let efectivo = Number(valor);

    if (valor == "" || isNaN(efectivo) || efectivo < 0) {
      alert("Ingrese el efectivo contado en caja");
      return;
    }

    let mensaje = "¿Desea cerrar la caja con S/ " + efectivo.toFixed(2) + " en efectivo?";
    if (this.resumen().pagosDudosos > 0) {
      mensaje = "Hay " + this.resumen().pagosDudosos + " pago(s) dudoso(s) sin aprobar que no se incluirán en el cierre.\n" + mensaje;
    }
    if (!confirm(mensaje)) {
      return;
    }

    let dudososAlCierre = this.resumen().pagosDudosos;
    this.cajaservice.cerrar(this.sesion.idUsuario, efectivo).subscribe({
      next: (data) => {
        this.comprobanteservice.generarCierre(data, dudososAlCierre);
        alert("Caja cerrada correctamente");
        $("#efectivoDeclarado").val("");
        this.listar();
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  imprimir(c: CajaDiaria) {
    this.comprobanteservice.generarCierre(c, 0);
  }
}
