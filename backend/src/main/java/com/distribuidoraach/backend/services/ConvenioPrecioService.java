package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.ConvenioPrecioModel;
import com.distribuidoraach.backend.repositories.IConvenioPrecioRepository;

@Service
public class ConvenioPrecioService {

    @Autowired
    IConvenioPrecioRepository convenioRepository;

    public ArrayList<ConvenioPrecioModel> listarTodos() {
        return (ArrayList<ConvenioPrecioModel>) convenioRepository.findAll();
    }

    public Optional<ConvenioPrecioModel> listarId(Long id) {
        return convenioRepository.findById(id);
    }

    public ArrayList<ConvenioPrecioModel> listarPorColegio(Long idColegio) {
        return convenioRepository.findByColegioIdColegio(idColegio);
    }

    public Optional<ConvenioPrecioModel> buscarPrecio(Long idColegio, Long idTexto) {
        return convenioRepository.findByColegioIdColegioAndTextoIdTexto(idColegio, idTexto);
    }

    public ConvenioPrecioModel nuevo(ConvenioPrecioModel convenio) {
        return convenioRepository.save(convenio);
    }

    public ConvenioPrecioModel actualizar(ConvenioPrecioModel c, Long id) {
        ConvenioPrecioModel r = convenioRepository.findById(id).get();
        r.setColegio(c.getColegio());
        r.setTexto(c.getTexto());
        r.setPrecioAcordado(c.getPrecioAcordado());
        convenioRepository.save(r);
        return r;
    }

    public boolean eliminar(Long id) {
        try {
            convenioRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}