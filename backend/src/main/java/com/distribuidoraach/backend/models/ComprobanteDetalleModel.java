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
@Table(name = "comprobante_detalle")
public class ComprobanteDetalleModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdComprobanteDetalle")
    private Long idComprobanteDetalle;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdComprobante", nullable = false)
    private ComprobanteElectronicoModel comprobante;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "IdTexto")
    private TextoEscolarModel texto;

    @Column(name = "Orden")
    private int orden;

    @Column(name = "UnidadMedida")
    private String unidadMedida;

    @Column(name = "Cantidad")
    private BigDecimal cantidad;

    @Column(name = "CodigoProducto")
    private String codigoProducto;

    @Column(name = "Descripcion")
    private String descripcion;

    @Column(name = "ValorUnitario")
    private BigDecimal valorUnitario;

    @Column(name = "PrecioUnitario")
    private BigDecimal precioUnitario;

    @Column(name = "TipoAfectacionIgv")
    private String tipoAfectacionIgv;

    @Column(name = "IgvItem")
    private BigDecimal igvItem;

    @Column(name = "ValorVentaItem")
    private BigDecimal valorVentaItem;

    @Column(name = "TotalItem")
    private BigDecimal totalItem;

    public Long getIdComprobanteDetalle() { return idComprobanteDetalle; }
    public void setIdComprobanteDetalle(Long idComprobanteDetalle) { this.idComprobanteDetalle = idComprobanteDetalle; }
    public ComprobanteElectronicoModel getComprobante() { return comprobante; }
    public void setComprobante(ComprobanteElectronicoModel comprobante) { this.comprobante = comprobante; }
    public TextoEscolarModel getTexto() { return texto; }
    public void setTexto(TextoEscolarModel texto) { this.texto = texto; }
    public int getOrden() { return orden; }
    public void setOrden(int orden) { this.orden = orden; }
    public String getUnidadMedida() { return unidadMedida; }
    public void setUnidadMedida(String unidadMedida) { this.unidadMedida = unidadMedida; }
    public BigDecimal getCantidad() { return cantidad; }
    public void setCantidad(BigDecimal cantidad) { this.cantidad = cantidad; }
    public String getCodigoProducto() { return codigoProducto; }
    public void setCodigoProducto(String codigoProducto) { this.codigoProducto = codigoProducto; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public BigDecimal getValorUnitario() { return valorUnitario; }
    public void setValorUnitario(BigDecimal valorUnitario) { this.valorUnitario = valorUnitario; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }
    public String getTipoAfectacionIgv() { return tipoAfectacionIgv; }
    public void setTipoAfectacionIgv(String tipoAfectacionIgv) { this.tipoAfectacionIgv = tipoAfectacionIgv; }
    public BigDecimal getIgvItem() { return igvItem; }
    public void setIgvItem(BigDecimal igvItem) { this.igvItem = igvItem; }
    public BigDecimal getValorVentaItem() { return valorVentaItem; }
    public void setValorVentaItem(BigDecimal valorVentaItem) { this.valorVentaItem = valorVentaItem; }
    public BigDecimal getTotalItem() { return totalItem; }
    public void setTotalItem(BigDecimal totalItem) { this.totalItem = totalItem; }
}