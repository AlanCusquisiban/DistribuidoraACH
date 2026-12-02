package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.SunatTipoComprobanteModel;

@Repository
public interface ISunatTipoComprobanteRepository extends JpaRepository<SunatTipoComprobanteModel, String> {
}