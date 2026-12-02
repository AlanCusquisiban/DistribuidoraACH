package com.distribuidoraach.backend.models;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "texto_escolar")
public class TextoEscolarModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdTexto")
    private Long idTexto;

    @Column(name = "CodigoProducto")
    private String codigoProducto;

    @Column(name = "CodigoSunat")
    private String codigoSunat;

    @Column(name = "Titulo")
    private String titulo;

    @Column(name = "Editorial")
    private String editorial;

    @Column(name = "Nivel")
    private String nivel;

    @Column(name = "UnidadMedida")
    private String unidadMedida;

    @Column(name = "PrecioBase")
    private BigDecimal precioBase;

    @Column(name = "TipoAfectacionIgv")
    private String tipoAfectacionIgv;

    @Column(name = "Estado")
    private int estado;

    public Long getIdTexto() {
        return idTexto;
    }

    public void setIdTexto(Long idTexto) {
        this.idTexto = idTexto;
    }

    public String getCodigoProducto() {
        return codigoProducto;
    }

    public void setCodigoProducto(String codigoProducto) {
        this.codigoProducto = codigoProducto;
    }

    public String getCodigoSunat() {
        return codigoSunat;
    }

    public void setCodigoSunat(String codigoSunat) {
        this.codigoSunat = codigoSunat;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getEditorial() {
        return editorial;
    }

    public void setEditorial(String editorial) {
        this.editorial = editorial;
    }

    public String getNivel() {
        return nivel;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    public String getUnidadMedida() {
        return unidadMedida;
    }

    public void setUnidadMedida(String unidadMedida) {
        this.unidadMedida = unidadMedida;
    }

    public BigDecimal getPrecioBase() {
        return precioBase;
    }

    public void setPrecioBase(BigDecimal precioBase) {
        this.precioBase = precioBase;
    }

    public String getTipoAfectacionIgv() {
        return tipoAfectacionIgv;
    }

    public void setTipoAfectacionIgv(String tipoAfectacionIgv) {
        this.tipoAfectacionIgv = tipoAfectacionIgv;
    }

    public int getEstado() {
        return estado;
    }

    public void setEstado(int estado) {
        this.estado = estado;
    }

}