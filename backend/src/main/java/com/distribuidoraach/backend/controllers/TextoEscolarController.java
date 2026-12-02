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

import com.distribuidoraach.backend.models.TextoEscolarModel;
import com.distribuidoraach.backend.services.TextoEscolarService;

@RestController
@RequestMapping("libros")
public class TextoEscolarController {

    @Autowired
    TextoEscolarService textoService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<TextoEscolarModel> listartodos() {
        return this.textoService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<TextoEscolarModel> listarporid(@PathVariable("id") Long id) {
        return this.textoService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/titulo/{tit}")
    public ArrayList<TextoEscolarModel> listarportitulo(@PathVariable("tit") String tit) {
        return this.textoService.listarTitulo(tit);
    }

@CrossOrigin(origins = "http://localhost:4200")
    @PostMapping
    public TextoEscolarModel registrar(@RequestBody TextoEscolarModel txt) {
        TextoEscolarModel e = new TextoEscolarModel();
        e.setCodigoProducto(txt.getCodigoProducto());
        e.setCodigoSunat(txt.getCodigoSunat() != null && !txt.getCodigoSunat().isBlank() ? txt.getCodigoSunat() : "55101500");
        e.setTitulo(txt.getTitulo());
        e.setEditorial(txt.getEditorial());
        e.setNivel(txt.getNivel());
        e.setUnidadMedida(txt.getUnidadMedida() != null && !txt.getUnidadMedida().isBlank() ? txt.getUnidadMedida() : "NIU");
        e.setPrecioBase(txt.getPrecioBase());
        e.setTipoAfectacionIgv(txt.getTipoAfectacionIgv() != null && !txt.getTipoAfectacionIgv().isBlank() ? txt.getTipoAfectacionIgv() : "20");
        e.setEstado(1);
        return this.textoService.nuevo(e);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/{id}")
    public TextoEscolarModel actualizar(@RequestBody TextoEscolarModel txt, @PathVariable("id") Long id) {
        return this.textoService.actualizar(txt, id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @DeleteMapping(path = "/{id}")
    public String eliminar(@PathVariable("id") Long id) {
        boolean ok = this.textoService.eliminar(id);
        if (ok) {
            return "Registro eliminado";
        } else {
            return "Error en eliminación";
        }
    }
}