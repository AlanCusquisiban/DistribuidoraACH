package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.InventarioFeriaModel;

@Repository
public interface IInventarioFeriaRepository extends JpaRepository<InventarioFeriaModel, Long> {
    ArrayList<InventarioFeriaModel> findByFeriaIdFeria(Long idFeria);
    Optional<InventarioFeriaModel> findByFeriaIdFeriaAndTextoIdTexto(Long idFeria, Long idTexto);
}