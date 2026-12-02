package com.distribuidoraach.backend.repositories;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.SerieCorrelativoModel;

@Repository
public interface ISerieCorrelativoRepository extends JpaRepository<SerieCorrelativoModel, Long> {
    Optional<SerieCorrelativoModel> findBySerie(String serie);
}