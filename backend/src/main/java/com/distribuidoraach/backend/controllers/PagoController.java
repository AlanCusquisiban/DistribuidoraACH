package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.PagoModel;
import com.distribuidoraach.backend.services.CajaDiariaService;

@RestController
@RequestMapping("pagos")
public class PagoController {

    @Autowired
    CajaDiariaService cajaService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<PagoModel> listartodos() {
        return this.cajaService.listarPagos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/dudosos")
    public ArrayList<PagoModel> listardudosos() {
        return this.cajaService.listarPagosDudosos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/aprobar/{id}")
    public PagoModel aprobar(@PathVariable("id") Long id) {
        return this.cajaService.aprobarPago(id);
    }
}