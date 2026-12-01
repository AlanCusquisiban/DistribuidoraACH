package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.InstitucionEducativaModel;
import com.distribuidoraach.backend.repositories.IInstitucionEducativaRepository;

@Service
public class InstitucionEducativaService {

    @Autowired
    IInstitucionEducativaRepository colegioRepository;

    public ArrayList<InstitucionEducativaModel> listarTodos() {
        return (ArrayList<InstitucionEducativaModel>) colegioRepository.findAll();
    }

    public ArrayList<InstitucionEducativaModel> listarNombre(String nombre) {
        return colegioRepository.findByNombreColegioContaining(nombre);
    }

    public Optional<InstitucionEducativaModel> listarId(Long id) {
        return colegioRepository.findById(id);
    }

    public InstitucionEducativaModel nuevo(InstitucionEducativaModel colegio) {
        return colegioRepository.save(colegio);
    }

    public InstitucionEducativaModel actualizar(InstitucionEducativaModel c, Long id) {
        InstitucionEducativaModel r = colegioRepository.findById(id).get();
        r.setNombreColegio(c.getNombreColegio());
        r.setDireccion(c.getDireccion());
        r.setContacto(c.getContacto());
        r.setEstado(c.getEstado());
        colegioRepository.save(r);
        return r;
    }

    public boolean eliminar(Long id) {
        try {
            colegioRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}