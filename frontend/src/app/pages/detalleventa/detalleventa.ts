import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Ventaservice } from '../../services/ventaservice';
import { Colegioservice } from '../../services/colegioservice';
import { Feriaservice } from '../../services/feriaservice';
import { Convenioservice } from '../../services/convenioservice';
import { Inventarioservice } from '../../services/inventarioservice';
import { Pagoservice } from '../../services/pagoservice';
import { Authservice } from '../../services/authservice';
import { Comprobanteservice } from '../../services/comprobanteservice';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import { ConvenioPrecio } from '../../models/ConvenioPrecio';
import { InventarioFeria } from '../../models/InventarioFeria';
import { DetalleVenta } from '../../models/DetalleVenta';
import { Pago } from '../../models/Pago';
import $ from 'jquery';

@Component({
  selector: 'app-detalleventa',
  imports: [CommonModule],
  templateUrl: './detalleventa.html',
  styleUrl: './detalleventa.css'
})
export class Detalleventa implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private ventaservice = inject(Ventaservice);
  private colegioservice = inject(Colegioservice);
  private feriaservice = inject(Feriaservice);
  private convenioservice = inject(Convenioservice);
  private inventarioservice = inject(Inventarioservice);
  private pagoservice = inject(Pagoservice);
  private authservice = inject(Authservice);
  private comprobanteservice = inject(Comprobanteservice);

  sesion = this.authservice.obtenerSesion();
  colegios = signal<InstitucionEducativa[]>([]);
  todasFerias: FeriaEscolar[] = [];
  ferias = signal<FeriaEscolar[]>([]);
  convenios = signal<ConvenioPrecio[]>([]);
  stockFeria = signal<InventarioFeria[]>([]);
  carrito = signal<any[]>([]);
  precioUnitario = signal(0);
  stockLibro = signal(0);
  conConvenio = signal(false);
  metodo = signal("Efectivo");
  guardando = signal(false);

  detalles = signal<DetalleVenta[]>([]);
  pago = signal<Pago | null>(null);

  ngOnInit(): void {
    if (this.id == 0) {
      this.colegioservice.lista().subscribe({
        next: (data) => {
          this.colegios.set(data.filter(c => c.estado == 1));
        },
        error: (err) => {
          console.log(err.message);
        }
      });
      this.feriaservice.lista().subscribe({
        next: (data) => {
          this.todasFerias = data.filter(f => f.estado != "Finalizada");
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    } else {
      this.ventaservice.detalles(this.id).subscribe({
        next: (data) => {
          this.detalles.set(data);
        },
        error: (err) => {
          console.log(err.message);
        }
      });
      this.pagoservice.lista().subscribe({
        next: (data) => {
          let p = data.find(x => x.venta.idVenta == this.id);
          if (p != null) {
            this.pago.set(p);
          }
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  cambiarColegio() {
    let idColegio = Number($("#idColegio").val());
    this.ferias.set(this.todasFerias.filter(f => f.colegio.idColegio == idColegio));
    this.stockFeria.set([]);
    this.carrito.set([]);
    this.limpiarLibro();
    $("#idFeria").val("0");

    if (idColegio == 0) {
      this.convenios.set([]);
      return;
    }
    this.convenioservice.listarPorColegio(idColegio).subscribe({
      next: (data) => {
        this.convenios.set(data);
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  cambiarFeria() {
    let idFeria = Number($("#idFeria").val());
    this.carrito.set([]);
    this.limpiarLibro();
    if (idFeria == 0) {
      this.stockFeria.set([]);
      return;
    }
    this.inventarioservice.listarPorFeria(idFeria).subscribe({
      next: (data) => {
        this.stockFeria.set(data.filter(x => x.stockActual > 0));
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  cambiarLibro() {
    let idTexto = Number($("#idTexto").val());
    let item = this.stockFeria().find(x => x.texto.idTexto == idTexto);
    if (item == null) {
      this.limpiarLibro();
      return;
    }
    let convenio = this.convenios().find(c => c.texto.idTexto == idTexto);
    if (convenio != null) {
      this.precioUnitario.set(convenio.precioAcordado);
      this.conConvenio.set(true);
    } else {
      this.precioUnitario.set(item.texto.precioBase);
      this.conConvenio.set(false);
    }
    this.stockLibro.set(item.stockActual - this.cantidadEnCarrito(idTexto));
  }

  limpiarLibro() {
    $("#idTexto").val("0");
    $("#cantidad").val("1");
    this.precioUnitario.set(0);
    this.stockLibro.set(0);
    this.conConvenio.set(false);
  }

  cantidadEnCarrito(idTexto: number) {
    let item = this.carrito().find(x => x.idTexto == idTexto);
    if (item == null) {
      return 0;
    }
    return item.cantidad;
  }

  agregar() {
    let idTexto = Number($("#idTexto").val());
    let cantidad = Number($("#cantidad").val());
    let item = this.stockFeria().find(x => x.texto.idTexto == idTexto);

    if (item == null) {
      alert("Seleccione un libro");
      return;
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      alert("Ingrese una cantidad válida");
      return;
    }
    if (cantidad > this.stockLibro()) {
      alert("Stock insuficiente en la feria. Disponible: " + this.stockLibro());
      return;
    }

    let lista = [...this.carrito()];
    let existe = lista.find(x => x.idTexto == idTexto);
    if (existe != null) {
      existe.cantidad = existe.cantidad + cantidad;
      existe.subtotal = existe.cantidad * existe.precio;
    } else {
      lista.push({
        idTexto: idTexto,
        titulo: item.texto.titulo,
        cantidad: cantidad,
        precio: this.precioUnitario(),
        subtotal: cantidad * this.precioUnitario()
      });
    }
    this.carrito.set(lista);
    this.limpiarLibro();
  }

  quitar(indice: number) {
    let lista = [...this.carrito()];
    lista.splice(indice, 1);
    this.carrito.set(lista);
    this.cambiarLibro();
  }

  total() {
    let suma = 0;
    for (let item of this.carrito()) {
      suma = suma + item.subtotal;
    }
    return suma;
  }

  totalDetalles() {
    let suma = 0;
    for (let item of this.detalles()) {
      suma = suma + item.subtotal;
    }
    return suma;
  }

  cambiarMetodo() {
    this.metodo.set(String($("#metodoPago").val()));
    if (this.metodo() == "Efectivo") {
      $("#codigoOperacion").val("");
    }
  }

  guardar() {
    let idColegio = Number($("#idColegio").val());
    let idFeria = Number($("#idFeria").val());
    let metodoPago = String($("#metodoPago").val());
    let codigo = String($("#codigoOperacion").val() ?? "").trim();

    if (idColegio == 0 || idFeria == 0) {
      alert("Seleccione el colegio y la feria");
      return;
    }
    if (this.carrito().length == 0) {
      alert("Agregue al menos un libro");
      return;
    }
    if (metodoPago != "Efectivo" && codigo == "") {
      alert("El código de operación es obligatorio para pagos con " + metodoPago);
      return;
    }

    let obj = {
      idColegio: idColegio,
      idUsuario: this.sesion.idUsuario,
      idFeria: idFeria,
      metodoPago: metodoPago,
      codigoOperacion: codigo,
      estadoPago: metodoPago == "Efectivo" ? "Validado" : "Dudoso",
      items: this.carrito().map(x => ({ idTexto: x.idTexto, cantidad: x.cantidad }))
    };

    let colegio = this.colegios().find(c => c.idColegio == idColegio);
    let resumen = {
      nombreColegio: colegio != null ? colegio.nombreColegio : "",
      carrito: this.carrito(),
      total: this.total()
    };

    if (!navigator.onLine) {
      this.guardarPendiente(obj, resumen);
      return;
    }

    this.guardando.set(true);
    this.ventaservice.registrar(obj).subscribe({
      next: (data) => {
        this.comprobanteservice.generar({
          numero: data.idVenta,
          fecha: new Date(data.fechaVenta).toLocaleString(),
          colegio: resumen.nombreColegio,
          vendedor: this.sesion.nombres + " " + this.sesion.apellidos,
          items: resumen.carrito,
          total: data.montoTotal,
          metodoPago: metodoPago,
          codigoOperacion: codigo,
          estadoPago: obj.estadoPago
        });
        alert("Venta registrada N° " + data.idVenta);
        this.activeModal.close("ok");
      },
      error: (err) => {
        this.guardando.set(false);
        if (err.status == 0) {
          this.guardarPendiente(obj, resumen);
        } else {
          alert(err.error);
        }
      }
    });
  }

  guardarPendiente(obj: any, resumen: any) {
    obj.nombreColegio = resumen.nombreColegio;
    obj.detalle = resumen.carrito;
    obj.total = resumen.total;
    this.ventaservice.guardarPendiente(obj);
    alert("Sin conexión. La venta se guardó como Pendiente y se enviará al volver la red.");
    this.activeModal.close("pendiente");
  }

  imprimir() {
    let d = this.detalles();
    if (d.length == 0) {
      return;
    }
    let p = this.pago();
    this.comprobanteservice.generar({
      numero: this.id,
      fecha: new Date(d[0].venta.fechaVenta).toLocaleString(),
      colegio: d[0].venta.colegio.nombreColegio,
      vendedor: d[0].venta.usuario.nombres + " " + d[0].venta.usuario.apellidos,
      items: d.map(x => ({ titulo: x.texto.titulo, cantidad: x.cantidad, precio: x.precioUnitario, subtotal: x.subtotal })),
      total: d[0].venta.montoTotal,
      metodoPago: p != null ? p.metodoPago : "-",
      codigoOperacion: p != null ? p.codigoOperacion : "",
      estadoPago: p != null ? p.estadoPago : "-"
    });
  }
}
