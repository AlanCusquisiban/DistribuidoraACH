package com.distribuidoraach.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.distribuidoraach.backend.models.FeriaEscolarModel;

@Repository
public interface IFeriaEscolarRepository extends JpaRepository<FeriaEscolarModel, Long> {
}