package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.DetalleVentaModel;
import com.distribuidoraach.backend.models.VentaModel;
import com.distribuidoraach.backend.services.VentaService;

@RestController
@RequestMapping("ventas")
public class VentaController {

    @Autowired
    VentaService ventaService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<VentaModel> listartodos() {
        return this.ventaService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}/detalles")
    public ArrayList<DetalleVentaModel> listardetalles(@PathVariable("id") Long id) {
        return this.ventaService.listarDetalles(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/registrar")
    public ResponseEntity<?> registrar(@RequestBody Map<String, Object> datos) {
        try {
            VentaModel v = this.ventaService.registrarVenta(datos);
            return ResponseEntity.ok(v);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/resumen")
    public Map<String, Object> resumen() {
        return this.ventaService.obtenerResumenDashboard();
    }
}