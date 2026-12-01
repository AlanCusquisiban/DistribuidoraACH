package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.InventarioFeriaModel;
import com.distribuidoraach.backend.models.InventarioModel;
import com.distribuidoraach.backend.services.InventarioService;

@RestController
@RequestMapping("inventario")
public class InventarioController {

    @Autowired
    InventarioService inventarioService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<InventarioModel> listarcentral() {
        return this.inventarioService.listarCentral();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/ferias")
    public ArrayList<InventarioFeriaModel> listarferias() {
        return this.inventarioService.listarFerias();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/feria/{idFeria}")
    public ArrayList<InventarioFeriaModel> listarporferia(@PathVariable("idFeria") Long idFeria) {
        return this.inventarioService.listarPorFeria(idFeria);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/transferir")
    public String transferir(@RequestParam("idTexto") Long idTexto,
            @RequestParam("idFeria") Long idFeria,
            @RequestParam("cantidad") int cantidad) {
        return this.inventarioService.transferirAFeria(idTexto, idFeria, cantidad);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/devolver")
    public String devolver(@RequestParam("idTexto") Long idTexto,
            @RequestParam("idFeria") Long idFeria,
            @RequestParam("cantidadBuena") int cantidadBuena,
            @RequestParam("cantidadDanada") int cantidadDanada) {
        return this.inventarioService.registrarDevolucion(idTexto, idFeria, cantidadBuena, cantidadDanada);
    }
}