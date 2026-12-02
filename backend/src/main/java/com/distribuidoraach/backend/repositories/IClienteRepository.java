package com.distribuidoraach.backend.repositories;

import java.util.ArrayList;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.ClienteModel;

@Repository
public interface IClienteRepository extends JpaRepository<ClienteModel, Long> {
    Optional<ClienteModel> findByNumeroDocumento(String numeroDocumento);
    ArrayList<ClienteModel> findByNombreRazonSocialContaining(String nombre);
}