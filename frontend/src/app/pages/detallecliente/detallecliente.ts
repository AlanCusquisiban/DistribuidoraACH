import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Clienteservice } from '../../services/clienteservice';
import { Catalogoservice } from '../../services/catalogoservice';
import $ from 'jquery';

@Component({
  selector: 'app-detallecliente',
  imports: [CommonModule],
  templateUrl: './detallecliente.html',
  styleUrl: './detallecliente.css'
})
export class Detallecliente implements OnInit {
  @Input('id') id: number = 0;
  activeModal = inject(NgbActiveModal);
  private clienteservice = inject(Clienteservice);
  private catalogoservice = inject(Catalogoservice);

  tiposDocumento = signal<any[]>([]);

  ngOnInit(): void {
    this.catalogoservice.tiposDocumento().subscribe({
      next: (data) => { this.tiposDocumento.set(data); }
    });

    if (this.id != 0) {
      this.clienteservice.obtener(this.id).subscribe({
        next: (data) => {
          $("#codigoTipoDocumento").val(data.tipoDocumento.codigo);
          $("#numeroDocumento").val(data.numeroDocumento);
          $("#nombreRazonSocial").val(data.nombreRazonSocial);
          $("#direccion").val(data.direccion ?? "");
          $("#ubigeo").val(data.ubigeo ?? "");
          $("#correo").val(data.correo ?? "");
          $("#telefono").val(data.telefono ?? "");
          $("#estado").val(data.estado);
        },
        error: (err) => { console.log(err.message); }
      });
    }
  }

  guardar() {
    let codTipo = String($("#codigoTipoDocumento").val() ?? "");
    let numDoc = String($("#numeroDocumento").val() ?? "").trim();
    let nombre = String($("#nombreRazonSocial").val() ?? "").trim();
    let direccion = String($("#direccion").val() ?? "").trim();
    let ubigeo = String($("#ubigeo").val() ?? "").trim();
    let correo = String($("#correo").val() ?? "").trim();
    let telefono = String($("#telefono").val() ?? "").trim();

    if (codTipo == "" || numDoc == "" || nombre == "") {
      alert("Complete tipo de documento, número y nombre/razón social");
      return;
    }
    if (codTipo == "1" && numDoc.length != 8) {
      alert("El DNI debe tener exactamente 8 dígitos");
      return;
    }
    if (codTipo == "6" && numDoc.length != 11) {
      alert("El RUC debe tener exactamente 11 dígitos");
      return;
    }

    let obj = {
      tipoDocumento: { codigo: codTipo },
      numeroDocumento: numDoc,
      nombreRazonSocial: nombre,
      direccion: direccion,
      ubigeo: ubigeo == "" ? null : ubigeo,
      correo: correo == "" ? null : correo,
      telefono: telefono == "" ? null : telefono,
      estado: Number($("#estado").val())
    };

    if (this.id == 0) {
      this.clienteservice.registrar(obj).subscribe({
        next: () => {
          alert("Cliente registrado");
          this.activeModal.close("ok");
        },
        error: (err) => { alert("Error al registrar cliente (verifique si el documento ya existe)"); console.log(err); }
      });
    } else {
      this.clienteservice.actualizar(this.id, obj).subscribe({
        next: () => {
          alert("Cliente actualizado");
          this.activeModal.close("ok");
        },
        error: (err) => { console.log(err.message); }
      });
    }
  }
}