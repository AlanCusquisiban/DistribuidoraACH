package com.distribuidoraach.backend.models;

import java.math.BigDecimal;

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
@Table(name = "convenio_precio")
public class ConvenioPrecioModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdConvenio")
    private Long idConvenio;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdColegio", nullable = false)
    private InstitucionEducativaModel colegio;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdTexto", nullable = false)
    private TextoEscolarModel texto;

    @Column(name = "PrecioAcordado")
    private BigDecimal precioAcordado;

    public Long getIdConvenio() {
        return idConvenio;
    }

    public void setIdConvenio(Long idConvenio) {
        this.idConvenio = idConvenio;
    }

    public InstitucionEducativaModel getColegio() {
        return colegio;
    }

    public void setColegio(InstitucionEducativaModel colegio) {
        this.colegio = colegio;
    }

    public TextoEscolarModel getTexto() {
        return texto;
    }

    public void setTexto(TextoEscolarModel texto) {
        this.texto = texto;
    }

    public BigDecimal getPrecioAcordado() {
        return precioAcordado;
    }

    public void setPrecioAcordado(BigDecimal precioAcordado) {
        this.precioAcordado = precioAcordado;
    }
}