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

import com.distribuidoraach.backend.models.ConvenioPrecioModel;
import com.distribuidoraach.backend.services.ConvenioPrecioService;

@RestController
@RequestMapping("convenios")
public class ConvenioPrecioController {

    @Autowired
    ConvenioPrecioService convenioService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<ConvenioPrecioModel> listartodos() {
        return this.convenioService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<ConvenioPrecioModel> listarporid(@PathVariable("id") Long id) {
        return this.convenioService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/colegio/{idColegio}")
    public ArrayList<ConvenioPrecioModel> listarporcolegio(@PathVariable("idColegio") Long idColegio) {
        return this.convenioService.listarPorColegio(idColegio);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/precio/{idColegio}/{idTexto}")
    public Optional<ConvenioPrecioModel> buscarprecio(@PathVariable("idColegio") Long idColegio,
            @PathVariable("idTexto") Long idTexto) {
        return this.convenioService.buscarPrecio(idColegio, idTexto);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping
    public ConvenioPrecioModel registrar(@RequestBody ConvenioPrecioModel conv) {
        ConvenioPrecioModel e = new ConvenioPrecioModel();
        e.setColegio(conv.getColegio());
        e.setTexto(conv.getTexto());
        e.setPrecioAcordado(conv.getPrecioAcordado());
        return this.convenioService.nuevo(e);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/{id}")
    public ConvenioPrecioModel actualizar(@RequestBody ConvenioPrecioModel conv, @PathVariable("id") Long id) {
        return this.convenioService.actualizar(conv, id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @DeleteMapping(path = "/{id}")
    public String eliminar(@PathVariable("id") Long id) {
        boolean ok = this.convenioService.eliminar(id);
        if (ok) {
            return "Registro eliminado";
        } else {
            return "Error en eliminación";
        }
    }
}