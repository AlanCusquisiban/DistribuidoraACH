package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.FeriaEscolarModel;
import com.distribuidoraach.backend.repositories.IFeriaEscolarRepository;

@Service
public class FeriaEscolarService {

    @Autowired
    IFeriaEscolarRepository feriaRepository;

    public ArrayList<FeriaEscolarModel> listarTodos() {
        return (ArrayList<FeriaEscolarModel>) feriaRepository.findAll();
    }

    public Optional<FeriaEscolarModel> listarId(Long id) {
        return feriaRepository.findById(id);
    }

    public FeriaEscolarModel nuevo(FeriaEscolarModel feria) {
        return feriaRepository.save(feria);
    }

    public FeriaEscolarModel actualizar(FeriaEscolarModel f, Long id) {
        FeriaEscolarModel r = feriaRepository.findById(id).get();
        r.setColegio(f.getColegio());
        r.setNombreFeria(f.getNombreFeria());
        r.setFechaInicio(f.getFechaInicio());
        r.setFechaFin(f.getFechaFin());
        r.setEstado(f.getEstado());
        feriaRepository.save(r);
        return r;
    }

    public boolean eliminar(Long id) {
        try {
            feriaRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}