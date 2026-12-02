package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.SunatTipoAfectacionIgvModel;

@Repository
public interface ISunatTipoAfectacionIgvRepository extends JpaRepository<SunatTipoAfectacionIgvModel, String> {
}