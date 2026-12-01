package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.FeriaEscolarModel;
import com.distribuidoraach.backend.services.FeriaEscolarService;

@RestController
@RequestMapping("ferias")
public class FeriaEscolarController {

    @Autowired
    FeriaEscolarService feriaService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<FeriaEscolarModel> listartodos() {
        return this.feriaService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<FeriaEscolarModel> listarporid(@PathVariable("id") Long id) {
        return this.feriaService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping
    public FeriaEscolarModel registrar(@RequestBody FeriaEscolarModel fer) {
        FeriaEscolarModel e = new FeriaEscolarModel();
        e.setColegio(fer.getColegio());
        e.setNombreFeria(fer.getNombreFeria());
        e.setFechaInicio(fer.getFechaInicio());
        e.setFechaFin(fer.getFechaFin());
        e.setEstado("Programada");
        return this.feriaService.nuevo(e);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/{id}")
    public FeriaEscolarModel actualizar(@RequestBody FeriaEscolarModel fer, @PathVariable("id") Long id) {
        return this.feriaService.actualizar(fer, id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @DeleteMapping(path = "/{id}")
    public String eliminar(@PathVariable("id") Long id) {
        boolean ok = this.feriaService.eliminar(id);
        if (ok) {
            return "Registro eliminado";
        } else {
            return "Error en eliminación";
        }
    }
}