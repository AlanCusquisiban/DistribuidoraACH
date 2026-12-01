package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.DetalleVentaModel;

@Repository
public interface IDetalleVentaRepository extends JpaRepository<DetalleVentaModel, Long> {
    ArrayList<DetalleVentaModel> findByVentaIdVenta(Long idVenta);
}