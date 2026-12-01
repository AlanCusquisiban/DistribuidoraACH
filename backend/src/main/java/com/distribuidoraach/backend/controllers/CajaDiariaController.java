package com.distribuidoraach.backend.controllers;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.CajaDiariaModel;
import com.distribuidoraach.backend.services.CajaDiariaService;

@RestController
@RequestMapping("caja")
public class CajaDiariaController {

    @Autowired
    CajaDiariaService cajaService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<CajaDiariaModel> listartodos() {
        return this.cajaService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/resumen")
    public Map<String, Object> resumen() {
        return this.cajaService.calcularResumen();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/cerrar")
    public CajaDiariaModel cerrar(@RequestParam("idUsuario") Long idUsuario,
            @RequestParam("efectivoDeclarado") BigDecimal efectivoDeclarado) {
        return this.cajaService.cerrarCaja(idUsuario, efectivoDeclarado);
    }
}