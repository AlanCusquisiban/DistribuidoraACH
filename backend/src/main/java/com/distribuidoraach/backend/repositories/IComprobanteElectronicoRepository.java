package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.ComprobanteElectronicoModel;

@Repository
public interface IComprobanteElectronicoRepository extends JpaRepository<ComprobanteElectronicoModel, Long> {
    ArrayList<ComprobanteElectronicoModel> findByVentaIdVenta(Long idVenta);
    ArrayList<ComprobanteElectronicoModel> findByTipoComprobanteCodigo(String codigo);
}