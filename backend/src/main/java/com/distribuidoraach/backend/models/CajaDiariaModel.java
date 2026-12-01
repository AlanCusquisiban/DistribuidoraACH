package com.distribuidoraach.backend.models;

import java.math.BigDecimal;
import java.time.LocalDateTime;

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
@Table(name = "caja_diaria")
public class CajaDiariaModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdCaja")
    private Long idCaja;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdUsuario", nullable = false)
    private UsuarioModel usuario;

    @Column(name = "FechaCierre")
    private LocalDateTime fechaCierre;

    @Column(name = "TotalEfectivoDeclarado")
    private BigDecimal totalEfectivoDeclarado;

    @Column(name = "TotalDigitalCalculado")
    private BigDecimal totalDigitalCalculado;

    @Column(name = "TotalGeneral")
    private BigDecimal totalGeneral;

    @Column(name = "Descuadre")
    private BigDecimal descuadre;

    @Column(name = "EstadoCaja")
    private String estadoCaja;

    public Long getIdCaja() {
        return idCaja;
    }

    public void setIdCaja(Long idCaja) {
        this.idCaja = idCaja;
    }

    public UsuarioModel getUsuario() {
        return usuario;
    }

    public void setUsuario(UsuarioModel usuario) {
        this.usuario = usuario;
    }

    public LocalDateTime getFechaCierre() {
        return fechaCierre;
    }

    public void setFechaCierre(LocalDateTime fechaCierre) {
        this.fechaCierre = fechaCierre;
    }

    public BigDecimal getTotalEfectivoDeclarado() {
        return totalEfectivoDeclarado;
    }

    public void setTotalEfectivoDeclarado(BigDecimal totalEfectivoDeclarado) {
        this.totalEfectivoDeclarado = totalEfectivoDeclarado;
    }

    public BigDecimal getTotalDigitalCalculado() {
        return totalDigitalCalculado;
    }

    public void setTotalDigitalCalculado(BigDecimal totalDigitalCalculado) {
        this.totalDigitalCalculado = totalDigitalCalculado;
    }

    public BigDecimal getTotalGeneral() {
        return totalGeneral;
    }

    public void setTotalGeneral(BigDecimal totalGeneral) {
        this.totalGeneral = totalGeneral;
    }

    public BigDecimal getDescuadre() {
        return descuadre;
    }

    public void setDescuadre(BigDecimal descuadre) {
        this.descuadre = descuadre;
    }

    public String getEstadoCaja() {
        return estadoCaja;
    }

    public void setEstadoCaja(String estadoCaja) {
        this.estadoCaja = estadoCaja;
    }
}