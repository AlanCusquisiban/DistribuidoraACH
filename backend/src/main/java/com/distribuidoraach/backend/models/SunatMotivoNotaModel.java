package com.distribuidoraach.backend.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "sunat_motivo_nota")
public class SunatMotivoNotaModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdMotivo")
    private Long idMotivo;

    @Column(name = "TipoComprobante")
    private String tipoComprobante;

    @Column(name = "Codigo")
    private String codigo;

    @Column(name = "Descripcion")
    private String descripcion;

    @Column(name = "Estado")
    private int estado;

    public Long getIdMotivo() { return idMotivo; }
    public void setIdMotivo(Long idMotivo) { this.idMotivo = idMotivo; }
    public String getTipoComprobante() { return tipoComprobante; }
    public void setTipoComprobante(String tipoComprobante) { this.tipoComprobante = tipoComprobante; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public int getEstado() { return estado; }
    public void setEstado(int estado) { this.estado = estado; }
}