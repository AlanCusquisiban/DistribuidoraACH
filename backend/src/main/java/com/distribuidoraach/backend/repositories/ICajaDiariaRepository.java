package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.CajaDiariaModel;

@Repository
public interface ICajaDiariaRepository extends JpaRepository<CajaDiariaModel, Long> {
}