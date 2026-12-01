package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.VentaModel;

@Repository
public interface IVentaRepository extends JpaRepository<VentaModel, Long> {
}