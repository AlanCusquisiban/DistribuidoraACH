package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.ConvenioPrecioModel;

@Repository
public interface IConvenioPrecioRepository extends JpaRepository<ConvenioPrecioModel, Long> {
    ArrayList<ConvenioPrecioModel> findByColegioIdColegio(Long idColegio);
    Optional<ConvenioPrecioModel> findByColegioIdColegioAndTextoIdTexto(Long idColegio, Long idTexto);
}