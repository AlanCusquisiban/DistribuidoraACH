package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.distribuidoraach.backend.models.EmpresaEmisoraModel;

@Repository
public interface IEmpresaEmisoraRepository extends JpaRepository<EmpresaEmisoraModel, Long> {
}