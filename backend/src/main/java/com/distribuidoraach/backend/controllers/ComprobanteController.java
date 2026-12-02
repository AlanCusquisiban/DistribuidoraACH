package com.distribuidoraach.backend.controllers;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.ComprobanteDetalleModel;
import com.distribuidoraach.backend.models.ComprobanteElectronicoModel;
import com.distribuidoraach.backend.services.ComprobanteElectronicoService;

@RestController
@RequestMapping("comprobantes")
public class ComprobanteController {

    @Autowired
    ComprobanteElectronicoService comprobanteService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<ComprobanteElectronicoModel> listartodos() {
        return this.comprobanteService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<ComprobanteElectronicoModel> listarporid(@PathVariable("id") Long id) {
        return this.comprobanteService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/venta/{idVenta}")
    public ArrayList<ComprobanteElectronicoModel> listarporventa(@PathVariable("idVenta") Long idVenta) {
        return this.comprobanteService.listarPorVenta(idVenta);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}/detalles")
    public ArrayList<ComprobanteDetalleModel> listardetalles(@PathVariable("id") Long id) {
        return this.comprobanteService.listarDetalles(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/emitir")
    public ResponseEntity<?> emitir(@RequestBody Map<String, Object> datos) {
        try {
            Long idVenta = ((Number) datos.get("idVenta")).longValue();
            String codigoTipo = datos.get("codigoTipoComprobante") != null
                    ? String.valueOf(datos.get("codigoTipoComprobante")) : "03";
            Long idCliente = datos.get("idCliente") != null
                    ? ((Number) datos.get("idCliente")).longValue() : 1L;
            ComprobanteElectronicoModel c = this.comprobanteService.emitirDesdeVenta(idVenta, codigoTipo, idCliente);
            return ResponseEntity.ok(c);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/nota")
    public ResponseEntity<?> emitirNota(@RequestBody Map<String, Object> datos) {
        try {
            Long idRef = ((Number) datos.get("idComprobanteReferencia")).longValue();
            String tipoNota = String.valueOf(datos.get("tipoNota"));
            Long idMotivo = ((Number) datos.get("idMotivo")).longValue();
            String sustento = datos.get("sustento") != null ? String.valueOf(datos.get("sustento")) : "";
            BigDecimal monto = datos.get("montoAjuste") != null && !String.valueOf(datos.get("montoAjuste")).isBlank()
                    ? new BigDecimal(String.valueOf(datos.get("montoAjuste"))) : null;
            ComprobanteElectronicoModel c = this.comprobanteService.emitirNota(idRef, tipoNota, idMotivo, sustento, monto);
            return ResponseEntity.ok(c);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}