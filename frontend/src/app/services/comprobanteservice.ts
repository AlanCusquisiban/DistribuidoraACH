import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';

@Injectable({
  providedIn: 'root'
})
export class Comprobanteservice {

  generar(datos: any) {
    const doc = new jsPDF({ unit: 'mm', format: [80, 160 + datos.items.length * 10] });
    let y = 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Distribuidora A&CH", 40, y, { align: "center" });
    y = y + 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Venta de textos escolares", 40, y, { align: "center" });
    y = y + 8;

    doc.setFont("helvetica", "bold");
    doc.text("COMPROBANTE DE VENTA N° " + datos.numero, 40, y, { align: "center" });
    y = y + 7;

    doc.setFont("helvetica", "normal");
    doc.text("Fecha: " + datos.fecha, 5, y);
    y = y + 5;
    doc.text("Colegio: " + datos.colegio, 5, y);
    y = y + 5;
    doc.text("Vendedor: " + datos.vendedor, 5, y);
    y = y + 4;
    doc.line(5, y, 75, y);
    y = y + 5;

    doc.setFont("helvetica", "bold");
    doc.text("Descripción", 5, y);
    doc.text("Cant.", 45, y, { align: "right" });
    doc.text("P.U.", 58, y, { align: "right" });
    doc.text("Importe", 75, y, { align: "right" });
    y = y + 5;
    doc.setFont("helvetica", "normal");

    for (let item of datos.items) {
      let lineas = doc.splitTextToSize(item.titulo, 36);
      doc.text(lineas, 5, y);
      doc.text(String(item.cantidad), 45, y, { align: "right" });
      doc.text(Number(item.precio).toFixed(2), 58, y, { align: "right" });
      doc.text(Number(item.subtotal).toFixed(2), 75, y, { align: "right" });
      y = y + lineas.length * 4 + 2;
    }

    doc.line(5, y, 75, y);
    y = y + 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("TOTAL: S/ " + Number(datos.total).toFixed(2), 75, y, { align: "right" });
    y = y + 7;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Método de pago: " + datos.metodoPago, 5, y);
    y = y + 5;
    if (datos.codigoOperacion != null && datos.codigoOperacion != "") {
      doc.text("Cód. operación: " + datos.codigoOperacion, 5, y);
      y = y + 5;
    }
    doc.text("Estado del pago: " + datos.estadoPago, 5, y);
    y = y + 8;

    doc.setFontSize(8);
    doc.text("Gracias por su compra", 40, y, { align: "center" });

    doc.save("comprobante_" + datos.numero + ".pdf");
  }

  generarCierre(caja: any, pagosDudosos: number) {
    const doc = new jsPDF();
    let fecha = new Date(caja.fechaCierre).toLocaleString();
    let y = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Distribuidora A&CH", 105, y, { align: "center" });
    y = y + 8;
    doc.setFontSize(12);
    doc.text("REPORTE DE CIERRE DE CAJA N° " + caja.idCaja, 105, y, { align: "center" });
    y = y + 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Fecha de cierre: " + fecha, 20, y);
    y = y + 7;
    doc.text("Responsable: " + caja.usuario.nombres + " " + caja.usuario.apellidos, 20, y);
    y = y + 7;
    doc.text("Estado: " + caja.estadoCaja, 20, y);
    y = y + 6;
    doc.line(20, y, 190, y);
    y = y + 10;

    let filas = [
      ["Efectivo declarado", caja.totalEfectivoDeclarado],
      ["Efectivo según sistema", Number(caja.totalEfectivoDeclarado) - Number(caja.descuadre)],
      ["Pagos digitales validados (Yape/Plin)", caja.totalDigitalCalculado],
      ["Total general", caja.totalGeneral],
      ["Descuadre", caja.descuadre]
    ];

    for (let fila of filas) {
      if (fila[0] == "Total general" || fila[0] == "Descuadre") {
        doc.setFont("helvetica", "bold");
      }
      doc.text(String(fila[0]), 20, y);
      doc.text("S/ " + Number(fila[1]).toFixed(2), 190, y, { align: "right" });
      y = y + 8;
    }

    y = y + 4;
    doc.setFont("helvetica", "normal");
    let descuadre = Number(caja.descuadre);
    if (descuadre == 0) {
      doc.text("La caja cuadra correctamente.", 20, y);
    } else if (descuadre > 0) {
      doc.text("Sobrante de efectivo: S/ " + descuadre.toFixed(2), 20, y);
    } else {
      doc.text("Faltante de efectivo: S/ " + Math.abs(descuadre).toFixed(2), 20, y);
    }
    y = y + 8;
    if (pagosDudosos > 0) {
      doc.text("Pagos dudosos sin aprobar al cierre: " + pagosDudosos + " (no incluidos en el total)", 20, y);
      y = y + 8;
    }

    y = y + 25;
    doc.line(70, y, 140, y);
    doc.text("Firma del responsable", 105, y + 6, { align: "center" });

    doc.save("cierre_caja_" + caja.idCaja + ".pdf");
  }

  generarSunat(comp: any, detalles: any[], pago?: any) {
    const doc = new jsPDF();
    let y = 18;
    const emp = comp.empresa || {};
    const cli = comp.cliente || {};
    const tipo = comp.tipoComprobante || {};

    // Cabecera emisor (izquierda)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(emp.razonSocial || "DISTRIBUIDORA A&CH E.I.R.L.", 15, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(emp.direccionFiscal || "", 15, y + 6);
    doc.text((emp.distrito || "") + " - " + (emp.provincia || "") + " - " + (emp.departamento || "") + " (Ubigeo: " + (emp.ubigeo || "") + ")", 15, y + 11);
    doc.text("Tel: " + (emp.telefono || "-") + "  |  Correo: " + (emp.correo || "-"), 15, y + 16);

    // Recuadro oficial SUNAT (derecha)
    doc.setDrawColor(40, 40, 40);
    doc.rect(132, 12, 63, 27);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("R.U.C. " + (emp.ruc || ""), 163.5, 19, { align: "center" });
    doc.setFontSize(9);
    let tituloComp = doc.splitTextToSize(tipo.descripcion || "COMPROBANTE ELECTRÓNICO", 58);
    doc.text(tituloComp, 163.5, 25, { align: "center" });
    doc.setFontSize(11);
    doc.text(comp.numeroCompleto || "", 163.5, 35, { align: "center" });

    y = 46;
    doc.line(15, y, 195, y);
    y += 6;

    // Datos del cliente y emisión
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Cliente:", 15, y);
    doc.setFont("helvetica", "normal");
    doc.text(cli.nombreRazonSocial || "CLIENTES VARIOS", 38, y);

    doc.setFont("helvetica", "bold");
    doc.text("Fecha Emisión:", 132, y);
    doc.setFont("helvetica", "normal");
    doc.text(new Date(comp.fechaEmision).toLocaleString(), 158, y);

    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text((cli.tipoDocumento?.abreviatura || "DOC") + ":", 15, y);
    doc.setFont("helvetica", "normal");
    doc.text(cli.numeroDocumento || "00000000", 38, y);

    doc.setFont("helvetica", "bold");
    doc.text("Moneda:", 132, y);
    doc.setFont("helvetica", "normal");
    doc.text(comp.moneda == "PEN" ? "SOLES (PEN)" : (comp.moneda || "PEN"), 158, y);

    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text("Dirección:", 15, y);
    doc.setFont("helvetica", "normal");
    doc.text(cli.direccion || "-", 38, y);

    if (comp.venta != null) {
      doc.setFont("helvetica", "bold");
      doc.text("Colegio:", 132, y);
      doc.setFont("helvetica", "normal");
      doc.text(comp.venta.colegio?.nombreColegio || "-", 158, y);
    }

    // Referencia si es Nota de Crédito (07) o Nota de Débito (08)
    if (comp.comprobanteReferencia != null) {
      y += 7;
      doc.setFillColor(245, 245, 245);
      doc.rect(15, y - 4, 180, 14, "F");
      doc.setFont("helvetica", "bold");
      doc.text("Documento que modifica:", 18, y);
      doc.setFont("helvetica", "normal");
      doc.text(comp.comprobanteReferencia.numeroCompleto + " (" + (comp.comprobanteReferencia.tipoComprobante?.abreviatura || "") + ")", 62, y);
      y += 5;
      doc.setFont("helvetica", "bold");
      doc.text("Motivo SUNAT:", 18, y);
      doc.setFont("helvetica", "normal");
      let mot = comp.motivoNota ? (comp.motivoNota.codigo + " - " + comp.motivoNota.descripcion) : "";
      doc.text(mot + (comp.sustentoNota ? " | " + comp.sustentoNota : ""), 48, y);
      y += 4;
    }

    y += 7;
    // Cabecera tabla de descripción SUNAT
    doc.setFillColor(33, 37, 41);
    doc.rect(15, y - 4, 180, 7, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("#", 17, y);
    doc.text("Cód.", 23, y);
    doc.text("U.M.", 40, y);
    doc.text("Cant.", 57, y, { align: "right" });
    doc.text("Descripción", 60, y);
    doc.text("V. Unit.", 142, y, { align: "right" });
    doc.text("P. Unit.", 160, y, { align: "right" });
    doc.text("IGV", 175, y, { align: "right" });
    doc.text("Importe", 193, y, { align: "right" });

    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    y += 6;

    for (let item of detalles) {
      let descLineas = doc.splitTextToSize(item.descripcion || "", 64);
      doc.text(String(item.orden), 17, y);
      doc.text(item.codigoProducto || "-", 23, y);
      doc.text(item.unidadMedida || "NIU", 40, y);
      doc.text(Number(item.cantidad).toFixed(2), 57, y, { align: "right" });
      doc.text(descLineas, 60, y);
      doc.text(Number(item.valorUnitario).toFixed(2), 142, y, { align: "right" });
      doc.text(Number(item.precioUnitario).toFixed(2), 160, y, { align: "right" });
      doc.text(Number(item.igvItem).toFixed(2), 175, y, { align: "right" });
      doc.text(Number(item.totalItem).toFixed(2), 193, y, { align: "right" });
      y += Math.max(descLineas.length * 4.2, 5.5);
    }

    doc.line(15, y, 195, y);
    y += 6;

    // Totales SUNAT
    doc.setFontSize(9);
    const totales = [
      ["OP. GRAVADA:", comp.opGravada],
      ["OP. EXONERADA:", comp.opExonerada],
      ["OP. INAFECTA:", comp.opInafecta],
      ["I.G.V. (18%):", comp.totalIgv],
      ["IMPORTE TOTAL:", comp.importeTotal]
    ];
    for (let t of totales) {
      let esFinal = t[0] == "IMPORTE TOTAL:";
      doc.setFont("helvetica", esFinal ? "bold" : "normal");
      doc.setFontSize(esFinal ? 10 : 9);
      doc.text(String(t[0]), 162, y, { align: "right" });
      doc.text("S/ " + Number(t[1] || 0).toFixed(2), 193, y, { align: "right" });
      y += 5.5;
    }

    y += 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("SON: " + this.montoEnLetras(Number(comp.importeTotal || 0)), 15, y);

    if (pago != null) {
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.text("Método de pago: " + pago.metodoPago + (pago.codigoOperacion ? " | Cód. Op: " + pago.codigoOperacion : "") + " | Estado pago: " + pago.estadoPago, 15, y);
    }

    // Bloque de Aceptación SUNAT (CDR + Hash)
    y += 8;
    doc.setDrawColor(180, 180, 180);
    doc.rect(15, y - 4, 180, 26);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("CONSTANCIA DE ACEPTACIÓN SUNAT (CDR)", 18, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("Estado SUNAT: " + (comp.estadoSunat || "ACEPTADO") + "   |   Código Respuesta: " + (comp.codigoRespuestaSunat || "0"), 18, y + 5);
    doc.text("Respuesta: " + (comp.mensajeRespuestaSunat || "Comprobante aceptado"), 18, y + 10);
    doc.text("Hash CPE: " + (comp.hashCpe || "-"), 18, y + 15);
    let fechaCorta = comp.fechaEmision ? String(comp.fechaEmision).substring(0, 10) : "";
    let resumenQr = [emp.ruc, tipo.codigo, comp.serie, comp.correlativo, Number(comp.totalIgv || 0).toFixed(2), Number(comp.importeTotal || 0).toFixed(2), fechaCorta, cli.tipoDocumento?.codigo || "0", cli.numeroDocumento || "00000000"].join("|");
    doc.setFontSize(7);
    doc.text("Representación impresa de " + (tipo.descripcion || "CPE") + " — " + resumenQr, 18, y + 20);

    doc.save((comp.numeroCompleto || "comprobante_sunat") + ".pdf");
  }

  private montoEnLetras(monto: number): string {
    let entero = Math.floor(monto);
    let centavos = Math.round((monto - entero) * 100);
    let centStr = String(centavos).padStart(2, "0");
    return entero + " CON " + centStr + "/100 SOLES";
  }
}
