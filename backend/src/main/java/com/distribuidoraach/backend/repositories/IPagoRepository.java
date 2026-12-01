package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.PagoModel;

@Repository
public interface IPagoRepository extends JpaRepository<PagoModel, Long> {
    ArrayList<PagoModel> findByEstadoPago(String estadoPago);
}