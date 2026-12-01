package com.distribuidoraach.backend.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.InventarioModel;

@Repository
public interface IInventarioRepository extends JpaRepository<InventarioModel, Long> {
    Optional<InventarioModel> findByTextoIdTextoAndTipoAlmacen(Long idTexto, String tipoAlmacen);
}