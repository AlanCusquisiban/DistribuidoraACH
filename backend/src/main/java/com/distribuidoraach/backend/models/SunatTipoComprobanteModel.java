package com.distribuidoraach.backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sunat_tipo_comprobante")
public class SunatTipoComprobanteModel {

    @Id
    @Column(name = "Codigo")
    private String codigo;

    @Column(name = "Descripcion")
    private String descripcion;

    @Column(name = "Abreviatura")
    private String abreviatura;

    @Column(name = "Estado")
    private int estado;

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getAbreviatura() {
        return abreviatura;
    }

    public void setAbreviatura(String abreviatura) {
        this.abreviatura = abreviatura;
    }

    public int getEstado() {
        return estado;
    }

    public void setEstado(int estado) {
        this.estado = estado;
    }

    
}