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

import com.distribuidoraach.backend.models.InstitucionEducativaModel;
import com.distribuidoraach.backend.services.InstitucionEducativaService;

@RestController
@RequestMapping("colegios")
public class InstitucionEducativaController {

    @Autowired
    InstitucionEducativaService colegioService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<InstitucionEducativaModel> listartodos() {
        return this.colegioService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<InstitucionEducativaModel> listarporid(@PathVariable("id") Long id) {
        return this.colegioService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/nombre/{nom}")
    public ArrayList<InstitucionEducativaModel> listarpornombre(@PathVariable("nom") String nom) {
        return this.colegioService.listarNombre(nom);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping
    public InstitucionEducativaModel registrar(@RequestBody InstitucionEducativaModel col) {
        InstitucionEducativaModel e = new InstitucionEducativaModel();
        e.setNombreColegio(col.getNombreColegio());
        e.setDireccion(col.getDireccion());
        e.setContacto(col.getContacto());
        e.setEstado(1);
        return this.colegioService.nuevo(e);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/{id}")
    public InstitucionEducativaModel actualizar(@RequestBody InstitucionEducativaModel col, @PathVariable("id") Long id) {
        return this.colegioService.actualizar(col, id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @DeleteMapping(path = "/{id}")
    public String eliminar(@PathVariable("id") Long id) {
        boolean ok = this.colegioService.eliminar(id);
        if (ok) {
            return "Registro eliminado";
        } else {
            return "Error en eliminación";
        }
    }
}