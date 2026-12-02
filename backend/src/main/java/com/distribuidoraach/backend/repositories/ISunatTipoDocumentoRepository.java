package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.SunatTipoDocumentoModel;

@Repository
public interface ISunatTipoDocumentoRepository extends JpaRepository<SunatTipoDocumentoModel, String> {
}