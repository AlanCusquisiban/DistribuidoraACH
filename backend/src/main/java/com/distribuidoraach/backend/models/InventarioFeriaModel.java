package com.distribuidoraach.backend.models;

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
@Table(name = "inventario_feria")
public class InventarioFeriaModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "IdInventarioFeria")
    private Long idInventarioFeria;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdFeria", nullable = false)
    private FeriaEscolarModel feria;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "IdTexto", nullable = false)
    private TextoEscolarModel texto;

    @Column(name = "StockActual")
    private int stockActual;

    public Long getIdInventarioFeria() {
        return idInventarioFeria;
    }

    public void setIdInventarioFeria(Long idInventarioFeria) {
        this.idInventarioFeria = idInventarioFeria;
    }

    public FeriaEscolarModel getFeria() {
        return feria;
    }

    public void setFeria(FeriaEscolarModel feria) {
        this.feria = feria;
    }

    public TextoEscolarModel getTexto() {
        return texto;
    }

    public void setTexto(TextoEscolarModel texto) {
        this.texto = texto;
    }

    public int getStockActual() {
        return stockActual;
    }

    public void setStockActual(int stockActual) {
        this.stockActual = stockActual;
    }
}