package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.ComprobanteDetalleModel;

@Repository
public interface IComprobanteDetalleRepository extends JpaRepository<ComprobanteDetalleModel, Long> {
    ArrayList<ComprobanteDetalleModel> findByComprobanteIdComprobanteOrderByOrdenAsc(Long idComprobante);
}