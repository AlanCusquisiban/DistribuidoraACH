package com.distribuidoraach.backend.models;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "feria_escolar")
public class FeriaEscolarModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdFeria")
    private Long idFeria;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdColegio", nullable = false)
    private InstitucionEducativaModel colegio;

    @Column(name = "NombreFeria")
    private String nombreFeria;

    @Column(name = "FechaInicio")
    private LocalDate fechaInicio;

    @Column(name = "FechaFin")
    private LocalDate fechaFin;

    @Column(name = "Estado")
    private String estado;

    public Long getIdFeria() {
        return idFeria;
    }

    public void setIdFeria(Long idFeria) {
        this.idFeria = idFeria;
    }

    public InstitucionEducativaModel getColegio() {
        return colegio;
    }

    public void setColegio(InstitucionEducativaModel colegio) {
        this.colegio = colegio;
    }

    public String getNombreFeria() {
        return nombreFeria;
    }

    public void setNombreFeria(String nombreFeria) {
        this.nombreFeria = nombreFeria;
    }

    public LocalDate getFechaInicio() {
        return fechaInicio;
    }

    public void setFechaInicio(LocalDate fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    public LocalDate getFechaFin() {
        return fechaFin;
    }

    public void setFechaFin(LocalDate fechaFin) {
        this.fechaFin = fechaFin;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }
}