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
import { Clienteservice } from '../../services/clienteservice';
import { Catalogoservice } from '../../services/catalogoservice';
import { Comprobantesunatservice } from '../../services/comprobantesunatservice';
import { Comprobanteservice } from '../../services/comprobanteservice';
import { InstitucionEducativa } from '../../models/InstitucionEducativa';
import { FeriaEscolar } from '../../models/FeriaEscolar';
import { ConvenioPrecio } from '../../models/ConvenioPrecio';
import { InventarioFeria } from '../../models/InventarioFeria';
import { DetalleVenta } from '../../models/DetalleVenta';
import { Pago } from '../../models/Pago';
import { Cliente } from '../../models/Cliente';
import { ComprobanteElectronico } from '../../models/ComprobanteElectronico';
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
  private clienteservice = inject(Clienteservice);
  private catalogoservice = inject(Catalogoservice);
  private comprobantesunat = inject(Comprobantesunatservice);
  private comprobanteservice = inject(Comprobanteservice);

  sesion = this.authservice.obtenerSesion();
  colegios = signal<InstitucionEducativa[]>([]);
  clientes = signal<Cliente[]>([]);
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
  comprobantes = signal<ComprobanteElectronico[]>([]);
  mostrarFormNota = signal(false);
  motivosNota = signal<any[]>([]);

  ngOnInit(): void {
    if (this.id == 0) {
      this.colegioservice.lista().subscribe({
        next: (data) => { this.colegios.set(data.filter(c => c.estado == 1)); }
      });
      this.feriaservice.lista().subscribe({
        next: (data) => { this.todasFerias = data.filter(f => f.estado != "Finalizada"); }
      });
      this.clienteservice.lista().subscribe({
        next: (data) => { this.clientes.set(data.filter(c => c.estado == 1)); }
      });
    } else {
      this.ventaservice.detalles(this.id).subscribe({
        next: (data) => { this.detalles.set(data); }
      });
      this.pagoservice.lista().subscribe({
        next: (data) => {
          let p = data.find(x => x.venta.idVenta == this.id);
          if (p != null) this.pago.set(p);
        }
      });
      this.cargarComprobantes();
    }
  }

  cargarComprobantes() {
    this.comprobantesunat.porVenta(this.id).subscribe({
      next: (data) => { this.comprobantes.set(data); }
    });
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
      next: (data) => { this.convenios.set(data); }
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
      next: (data) => { this.stockFeria.set(data.filter(x => x.stockActual > 0)); }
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
    return item == null ? 0 : item.cantidad;
  }

  agregar() {
    let idTexto = Number($("#idTexto").val());
    let cantidad = Number($("#cantidad").val());
    let item = this.stockFeria().find(x => x.texto.idTexto == idTexto);

    if (item == null) { alert("Seleccione un libro"); return; }
    if (!Number.isInteger(cantidad) || cantidad <= 0) { alert("Ingrese una cantidad válida"); return; }
    if (cantidad > this.stockLibro()) { alert("Stock insuficiente en la feria. Disponible: " + this.stockLibro()); return; }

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
    for (let item of this.carrito()) suma += item.subtotal;
    return suma;
  }

  totalDetalles() {
    let suma = 0;
    for (let item of this.detalles()) suma += item.subtotal;
    return suma;
  }

  cambiarMetodo() {
    this.metodo.set(String($("#metodoPago").val()));
    if (this.metodo() == "Efectivo") $("#codigoOperacion").val("");
  }

  guardar() {
    let idColegio = Number($("#idColegio").val());
    let idFeria = Number($("#idFeria").val());
    let tipoComp = String($("#tipoComprobante").val() ?? "03");
    let idCliente = Number($("#idCliente").val() ?? 1);
    let metodoPago = String($("#metodoPago").val());
    let codigo = String($("#codigoOperacion").val() ?? "").trim();

    if (idColegio == 0 || idFeria == 0) { alert("Seleccione el colegio y la feria"); return; }
    if (this.carrito().length == 0) { alert("Agregue al menos un libro"); return; }
    if (metodoPago != "Efectivo" && codigo == "") { alert("El código de operación es obligatorio para pagos con " + metodoPago); return; }

    let cli = this.clientes().find(c => c.idCliente == idCliente);
    if (tipoComp == "01" && (cli == null || cli.tipoDocumento.codigo != "6" || cli.numeroDocumento.length != 11)) {
      alert("Para emitir Factura Electrónica (01) debe seleccionar un cliente con RUC de 11 dígitos");
      return;
    }

    let obj = {
      idColegio: idColegio,
      idUsuario: this.sesion.idUsuario,
      idFeria: idFeria,
      codigoTipoComprobante: tipoComp,
      idCliente: idCliente,
      metodoPago: metodoPago,
      codigoOperacion: codigo,
      estadoPago: metodoPago == "Efectivo" ? "Validado" : "Dudoso",
      items: this.carrito().map(x => ({ idTexto: x.idTexto, cantidad: x.cantidad }))
    };

    let colegio = this.colegios().find(c => c.idColegio == idColegio);
    let resumen = { nombreColegio: colegio != null ? colegio.nombreColegio : "", carrito: this.carrito(), total: this.total() };

    if (!navigator.onLine) {
      this.guardarPendiente(obj, resumen);
      return;
    }

    this.guardando.set(true);
    this.ventaservice.registrar(obj).subscribe({
      next: (data) => {
        this.comprobantesunat.porVenta(data.idVenta).subscribe({
          next: (comps) => {
            if (comps.length > 0) {
              let c = comps[0];
              this.comprobantesunat.detalles(c.idComprobante).subscribe({
                next: (dets) => {
                  this.comprobanteservice.generarSunat(c, dets, { metodoPago, codigoOperacion: codigo, estadoPago: obj.estadoPago });
                  alert("Venta N° " + data.idVenta + " y " + c.numeroCompleto + " aceptados por SUNAT");
                  this.activeModal.close("ok");
                }
              });
            } else {
              alert("Venta registrada N° " + data.idVenta);
              this.activeModal.close("ok");
            }
          }
        });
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

  imprimirComprobante(comp: ComprobanteElectronico) {
    this.comprobantesunat.detalles(comp.idComprobante).subscribe({
      next: (dets) => {
        this.comprobanteservice.generarSunat(comp, dets, this.pago());
      }
    });
  }

  comprobantePrincipal() {
    return this.comprobantes().find(c => c.tipoComprobante.codigo == "01" || c.tipoComprobante.codigo == "03") || null;
  }

  abrirNota() {
    this.mostrarFormNota.set(!this.mostrarFormNota());
    if (this.mostrarFormNota()) {
      this.cargarMotivos("07");
    }
  }

  cargarMotivos(tipo: string) {
    this.catalogoservice.motivos(tipo).subscribe({
      next: (data) => { this.motivosNota.set(data); }
    });
  }

  cambiarTipoNota() {
    let tipo = String($("#tipoNota").val() ?? "07");
    this.cargarMotivos(tipo);
  }

  emitirNota() {
    let ref = this.comprobantePrincipal();
    if (ref == null) return;
    let tipoNota = String($("#tipoNota").val() ?? "07");
    let idMotivo = Number($("#idMotivo").val());
    let sustento = String($("#sustentoNota").val() ?? "").trim();
    let montoAjuste = String($("#montoAjuste").val() ?? "").trim();

    if (!idMotivo) { alert("Seleccione el motivo SUNAT"); return; }

    this.comprobantesunat.emitirNota({
      idComprobanteReferencia: ref.idComprobante,
      tipoNota: tipoNota,
      idMotivo: idMotivo,
      sustento: sustento,
      montoAjuste: montoAjuste
    }).subscribe({
      next: (nota) => {
        this.mostrarFormNota.set(false);
        this.cargarComprobantes();
        this.imprimirComprobante(nota);
        alert(nota.tipoComprobante.descripcion + " " + nota.numeroCompleto + " emitida y aceptada por SUNAT");
      },
      error: (err) => { alert(err.error); }
    });
  }

  imprimir() {
    let principal = this.comprobantePrincipal();
    if (principal != null) {
      this.imprimirComprobante(principal);
      return;
    }
    let d = this.detalles();
    if (d.length == 0) return;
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