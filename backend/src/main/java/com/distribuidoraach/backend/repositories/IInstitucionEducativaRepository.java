package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.InstitucionEducativaModel;

@Repository
public interface IInstitucionEducativaRepository extends JpaRepository<InstitucionEducativaModel, Long> {
    ArrayList<InstitucionEducativaModel> findByNombreColegioContaining(String nombreColegio);
}