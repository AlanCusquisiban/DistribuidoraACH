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
}
