package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.TextoEscolarModel;

@Repository
public interface ITextoEscolarRepository extends JpaRepository<TextoEscolarModel, Long> {
    ArrayList<TextoEscolarModel> findByTituloContaining(String titulo);
    ArrayList<TextoEscolarModel> findByNivel(String nivel);
}