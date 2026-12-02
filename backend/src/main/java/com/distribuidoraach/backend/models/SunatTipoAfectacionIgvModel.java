package com.distribuidoraach.backend.models;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sunat_tipo_afectacion_igv")
public class SunatTipoAfectacionIgvModel {

    @Id
    @Column(name = "Codigo")
    private String codigo;

    @Column(name = "Descripcion")
    private String descripcion;

    @Column(name = "CodigoTributo")
    private String codigoTributo;

    @Column(name = "NombreTributo")
    private String nombreTributo;

    @Column(name = "PorcentajeIgv")
    private BigDecimal porcentajeIgv;

    @Column(name = "Estado")
    private int estado;

    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getCodigoTributo() { return codigoTributo; }
    public void setCodigoTributo(String codigoTributo) { this.codigoTributo = codigoTributo; }
    public String getNombreTributo() { return nombreTributo; }
    public void setNombreTributo(String nombreTributo) { this.nombreTributo = nombreTributo; }
    public BigDecimal getPorcentajeIgv() { return porcentajeIgv; }
    public void setPorcentajeIgv(BigDecimal porcentajeIgv) { this.porcentajeIgv = porcentajeIgv; }
    public int getEstado() { return estado; }
    public void setEstado(int estado) { this.estado = estado; }
}