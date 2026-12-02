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
@Table(name = "comprobante_electronico")
public class ComprobanteElectronicoModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdComprobante")
    private Long idComprobante;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "IdVenta")
    private VentaModel venta;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdEmpresa", nullable = false)
    private EmpresaEmisoraModel empresa;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdCliente", nullable = false)
    private ClienteModel cliente;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "CodigoTipoComprobante", nullable = false)
    private SunatTipoComprobanteModel tipoComprobante;

    @Column(name = "Serie")
    private String serie;

    @Column(name = "Correlativo")
    private int correlativo;

    @Column(name = "NumeroCompleto")
    private String numeroCompleto;

    @Column(name = "FechaEmision")
    private LocalDateTime fechaEmision;

    @Column(name = "Moneda")
    private String moneda;

    @Column(name = "OpGravada")
    private BigDecimal opGravada;

    @Column(name = "OpExonerada")
    private BigDecimal opExonerada;

    @Column(name = "OpInafecta")
    private BigDecimal opInafecta;

    @Column(name = "TotalIgv")
    private BigDecimal totalIgv;

    @Column(name = "ImporteTotal")
    private BigDecimal importeTotal;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "IdComprobanteReferencia")
    private ComprobanteElectronicoModel comprobanteReferencia;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "IdMotivoNota")
    private SunatMotivoNotaModel motivoNota;

    @Column(name = "SustentoNota")
    private String sustentoNota;

    @Column(name = "EstadoSunat")
    private String estadoSunat;

    @Column(name = "CodigoRespuestaSunat")
    private String codigoRespuestaSunat;

    @Column(name = "MensajeRespuestaSunat")
    private String mensajeRespuestaSunat;

    @Column(name = "HashCpe")
    private String hashCpe;

    @Column(name = "FechaRespuestaSunat")
    private LocalDateTime fechaRespuestaSunat;

    public Long getIdComprobante() { return idComprobante; }
    public void setIdComprobante(Long idComprobante) { this.idComprobante = idComprobante; }
    public VentaModel getVenta() { return venta; }
    public void setVenta(VentaModel venta) { this.venta = venta; }
    public EmpresaEmisoraModel getEmpresa() { return empresa; }
    public void setEmpresa(EmpresaEmisoraModel empresa) { this.empresa = empresa; }
    public ClienteModel getCliente() { return cliente; }
    public void setCliente(ClienteModel cliente) { this.cliente = cliente; }
    public SunatTipoComprobanteModel getTipoComprobante() { return tipoComprobante; }
    public void setTipoComprobante(SunatTipoComprobanteModel tipoComprobante) { this.tipoComprobante = tipoComprobante; }
    public String getSerie() { return serie; }
    public void setSerie(String serie) { this.serie = serie; }
    public int getCorrelativo() { return correlativo; }
    public void setCorrelativo(int correlativo) { this.correlativo = correlativo; }
    public String getNumeroCompleto() { return numeroCompleto; }
    public void setNumeroCompleto(String numeroCompleto) { this.numeroCompleto = numeroCompleto; }
    public LocalDateTime getFechaEmision() { return fechaEmision; }
    public void setFechaEmision(LocalDateTime fechaEmision) { this.fechaEmision = fechaEmision; }
    public String getMoneda() { return moneda; }
    public void setMoneda(String moneda) { this.moneda = moneda; }
    public BigDecimal getOpGravada() { return opGravada; }
    public void setOpGravada(BigDecimal opGravada) { this.opGravada = opGravada; }
    public BigDecimal getOpExonerada() { return opExonerada; }
    public void setOpExonerada(BigDecimal opExonerada) { this.opExonerada = opExonerada; }
    public BigDecimal getOpInafecta() { return opInafecta; }
    public void setOpInafecta(BigDecimal opInafecta) { this.opInafecta = opInafecta; }
    public BigDecimal getTotalIgv() { return totalIgv; }
    public void setTotalIgv(BigDecimal totalIgv) { this.totalIgv = totalIgv; }
    public BigDecimal getImporteTotal() { return importeTotal; }
    public void setImporteTotal(BigDecimal importeTotal) { this.importeTotal = importeTotal; }
    public ComprobanteElectronicoModel getComprobanteReferencia() { return comprobanteReferencia; }
    public void setComprobanteReferencia(ComprobanteElectronicoModel comprobanteReferencia) { this.comprobanteReferencia = comprobanteReferencia; }
    public SunatMotivoNotaModel getMotivoNota() { return motivoNota; }
    public void setMotivoNota(SunatMotivoNotaModel motivoNota) { this.motivoNota = motivoNota; }
    public String getSustentoNota() { return sustentoNota; }
    public void setSustentoNota(String sustentoNota) { this.sustentoNota = sustentoNota; }
    public String getEstadoSunat() { return estadoSunat; }
    public void setEstadoSunat(String estadoSunat) { this.estadoSunat = estadoSunat; }
    public String getCodigoRespuestaSunat() { return codigoRespuestaSunat; }
    public void setCodigoRespuestaSunat(String codigoRespuestaSunat) { this.codigoRespuestaSunat = codigoRespuestaSunat; }
    public String getMensajeRespuestaSunat() { return mensajeRespuestaSunat; }
    public void setMensajeRespuestaSunat(String mensajeRespuestaSunat) { this.mensajeRespuestaSunat = mensajeRespuestaSunat; }
    public String getHashCpe() { return hashCpe; }
    public void setHashCpe(String hashCpe) { this.hashCpe = hashCpe; }
    public LocalDateTime getFechaRespuestaSunat() { return fechaRespuestaSunat; }
    public void setFechaRespuestaSunat(LocalDateTime fechaRespuestaSunat) { this.fechaRespuestaSunat = fechaRespuestaSunat; }
}