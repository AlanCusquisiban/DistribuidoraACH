package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.TextoEscolarModel;
import com.distribuidoraach.backend.repositories.ITextoEscolarRepository;

@Service
public class TextoEscolarService {

    @Autowired
    ITextoEscolarRepository textoRepository;

    public ArrayList<TextoEscolarModel> listarTodos() {
        return (ArrayList<TextoEscolarModel>) textoRepository.findAll();
    }

    public ArrayList<TextoEscolarModel> listarTitulo(String titulo) {
        return textoRepository.findByTituloContaining(titulo);
    }

    public ArrayList<TextoEscolarModel> listarNivel(String nivel) {
        return textoRepository.findByNivel(nivel);
    }

    public Optional<TextoEscolarModel> listarId(Long id) {
        return textoRepository.findById(id);
    }

    public TextoEscolarModel nuevo(TextoEscolarModel texto) {
        return textoRepository.save(texto);
    }

public TextoEscolarModel actualizar(TextoEscolarModel t, Long id) {
        TextoEscolarModel r = textoRepository.findById(id).get();
        r.setCodigoProducto(t.getCodigoProducto());
        r.setCodigoSunat(t.getCodigoSunat());
        r.setTitulo(t.getTitulo());
        r.setEditorial(t.getEditorial());
        r.setNivel(t.getNivel());
        r.setUnidadMedida(t.getUnidadMedida() != null ? t.getUnidadMedida() : "NIU");
        r.setPrecioBase(t.getPrecioBase());
        r.setTipoAfectacionIgv(t.getTipoAfectacionIgv() != null ? t.getTipoAfectacionIgv() : "20");
        r.setEstado(t.getEstado());
        textoRepository.save(r);
        return r;
    }

    public boolean eliminar(Long id) {
        try {
            textoRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}