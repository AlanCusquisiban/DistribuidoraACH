package com.distribuidoraach.backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "serie_correlativo")
public class SerieCorrelativoModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdSerie")
    private Long idSerie;

    @Column(name = "CodigoTipoComprobante")
    private String codigoTipoComprobante;

    @Column(name = "Serie")
    private String serie;

    @Column(name = "CorrelativoActual")
    private int correlativoActual;

    @Column(name = "Estado")
    private int estado;

    public Long getIdSerie() { return idSerie; }
    public void setIdSerie(Long idSerie) { this.idSerie = idSerie; }
    public String getCodigoTipoComprobante() { return codigoTipoComprobante; }
    public void setCodigoTipoComprobante(String codigoTipoComprobante) { this.codigoTipoComprobante = codigoTipoComprobante; }
    public String getSerie() { return serie; }
    public void setSerie(String serie) { this.serie = serie; }
    public int getCorrelativoActual() { return correlativoActual; }
    public void setCorrelativoActual(int correlativoActual) { this.correlativoActual = correlativoActual; }
    public int getEstado() { return estado; }
    public void setEstado(int estado) { this.estado = estado; }
}