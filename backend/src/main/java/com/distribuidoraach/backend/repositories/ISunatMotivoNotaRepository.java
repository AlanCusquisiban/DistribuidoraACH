package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.SunatMotivoNotaModel;

@Repository
public interface ISunatMotivoNotaRepository extends JpaRepository<SunatMotivoNotaModel, Long> {
    ArrayList<SunatMotivoNotaModel> findByTipoComprobante(String tipoComprobante);
}