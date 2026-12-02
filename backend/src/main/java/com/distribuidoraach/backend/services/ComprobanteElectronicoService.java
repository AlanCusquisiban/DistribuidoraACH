package com.distribuidoraach.backend.services;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.distribuidoraach.backend.models.ClienteModel;
import com.distribuidoraach.backend.models.ComprobanteDetalleModel;
import com.distribuidoraach.backend.models.ComprobanteElectronicoModel;
import com.distribuidoraach.backend.models.DetalleVentaModel;
import com.distribuidoraach.backend.models.EmpresaEmisoraModel;
import com.distribuidoraach.backend.models.SerieCorrelativoModel;
import com.distribuidoraach.backend.models.SunatMotivoNotaModel;
import com.distribuidoraach.backend.models.SunatTipoComprobanteModel;
import com.distribuidoraach.backend.models.TextoEscolarModel;
import com.distribuidoraach.backend.models.VentaModel;
import com.distribuidoraach.backend.repositories.IClienteRepository;
import com.distribuidoraach.backend.repositories.IComprobanteDetalleRepository;
import com.distribuidoraach.backend.repositories.IComprobanteElectronicoRepository;
import com.distribuidoraach.backend.repositories.IDetalleVentaRepository;
import com.distribuidoraach.backend.repositories.IEmpresaEmisoraRepository;
import com.distribuidoraach.backend.repositories.ISerieCorrelativoRepository;
import com.distribuidoraach.backend.repositories.ISunatMotivoNotaRepository;
import com.distribuidoraach.backend.repositories.ISunatTipoComprobanteRepository;
import com.distribuidoraach.backend.repositories.IVentaRepository;

@Service
public class ComprobanteElectronicoService {

    @Autowired
    IComprobanteElectronicoRepository comprobanteRepo;

    @Autowired
    IComprobanteDetalleRepository detalleCompRepo;

    @Autowired
    IVentaRepository ventaRepo;

    @Autowired
    IDetalleVentaRepository detalleVentaRepo;

    @Autowired
    IEmpresaEmisoraRepository empresaRepo;

    @Autowired
    IClienteRepository clienteRepo;

    @Autowired
    ISunatTipoComprobanteRepository tipoCompRepo;

    @Autowired
    ISerieCorrelativoRepository serieRepo;

    @Autowired
    ISunatMotivoNotaRepository motivoRepo;

    public ArrayList<ComprobanteElectronicoModel> listarTodos() {
        return (ArrayList<ComprobanteElectronicoModel>) comprobanteRepo.findAll();
    }

    public Optional<ComprobanteElectronicoModel> listarId(Long id) {
        return comprobanteRepo.findById(id);
    }

    public ArrayList<ComprobanteElectronicoModel> listarPorVenta(Long idVenta) {
        return comprobanteRepo.findByVentaIdVenta(idVenta);
    }

    public ArrayList<ComprobanteDetalleModel> listarDetalles(Long idComprobante) {
        return detalleCompRepo.findByComprobanteIdComprobanteOrderByOrdenAsc(idComprobante);
    }

    @Transactional
    public ComprobanteElectronicoModel emitirDesdeVenta(Long idVenta, String codigoTipo, Long idCliente) {
        String tipoCod = (codigoTipo != null && !codigoTipo.isBlank()) ? codigoTipo : "03";
        Long cliId = (idCliente != null && idCliente > 0) ? idCliente : 1L;

        VentaModel venta = ventaRepo.findById(idVenta)
                .orElseThrow(() -> new RuntimeException("Venta no encontrada"));
        EmpresaEmisoraModel empresa = empresaRepo.findById(1L)
                .orElseThrow(() -> new RuntimeException("Empresa emisora no configurada"));
        ClienteModel cliente = clienteRepo.findById(cliId)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        SunatTipoComprobanteModel tipo = tipoCompRepo.findById(tipoCod)
                .orElseThrow(() -> new RuntimeException("Tipo de comprobante inválido"));

        if ("01".equals(tipoCod)) {
            if (!"6".equals(cliente.getTipoDocumento().getCodigo()) || cliente.getNumeroDocumento().length() != 11) {
                throw new RuntimeException("Para emitir Factura (01) el cliente debe tener RUC de 11 dígitos");
            }
        }

        String serieStr = "01".equals(tipoCod) ? "F001" : "B001";
        SerieCorrelativoModel serie = serieRepo.findBySerie(serieStr)
                .orElseThrow(() -> new RuntimeException("Serie no configurada: " + serieStr));
        int nuevoCorrelativo = serie.getCorrelativoActual() + 1;
        serie.setCorrelativoActual(nuevoCorrelativo);
        serieRepo.save(serie);

        String numeroCompleto = serieStr + "-" + String.format("%08d", nuevoCorrelativo);
        LocalDateTime ahora = LocalDateTime.now();

        ComprobanteElectronicoModel comp = new ComprobanteElectronicoModel();
        comp.setVenta(venta);
        comp.setEmpresa(empresa);
        comp.setCliente(cliente);
        comp.setTipoComprobante(tipo);
        comp.setSerie(serieStr);
        comp.setCorrelativo(nuevoCorrelativo);
        comp.setNumeroCompleto(numeroCompleto);
        comp.setFechaEmision(ahora);
        comp.setMoneda("PEN");
        comp.setOpGravada(BigDecimal.ZERO);
        comp.setOpExonerada(BigDecimal.ZERO);
        comp.setOpInafecta(BigDecimal.ZERO);
        comp.setTotalIgv(BigDecimal.ZERO);
        comp.setImporteTotal(BigDecimal.ZERO);
        comp.setEstadoSunat("PENDIENTE");
        comp = comprobanteRepo.save(comp);

        List<DetalleVentaModel> detallesVenta = detalleVentaRepo.findByVentaIdVenta(idVenta);
        BigDecimal opGravada = BigDecimal.ZERO;
        BigDecimal opExonerada = BigDecimal.ZERO;
        BigDecimal opInafecta = BigDecimal.ZERO;
        BigDecimal totalIgv = BigDecimal.ZERO;
        BigDecimal importeTotal = BigDecimal.ZERO;
        BigDecimal factorIgv = new BigDecimal("1.18");

        int orden = 1;
        for (DetalleVentaModel dv : detallesVenta) {
            TextoEscolarModel txt = dv.getTexto();
            String afectacion = (txt.getTipoAfectacionIgv() != null) ? txt.getTipoAfectacionIgv() : "20";
            String unidad = (txt.getUnidadMedida() != null) ? txt.getUnidadMedida() : "NIU";
            String codProd = (txt.getCodigoProducto() != null) ? txt.getCodigoProducto() : ("LIB-" + txt.getIdTexto());

            BigDecimal cant = BigDecimal.valueOf(dv.getCantidad()).setScale(4, RoundingMode.HALF_UP);
            BigDecimal precioUnit = dv.getPrecioUnitario().setScale(6, RoundingMode.HALF_UP);
            BigDecimal totalItem = dv.getSubtotal().setScale(2, RoundingMode.HALF_UP);

            BigDecimal valorUnit;
            BigDecimal valorVentaItem;
            BigDecimal igvItem;

            if ("10".equals(afectacion)) {
                valorUnit = precioUnit.divide(factorIgv, 6, RoundingMode.HALF_UP);
                valorVentaItem = valorUnit.multiply(cant).setScale(2, RoundingMode.HALF_UP);
                igvItem = totalItem.subtract(valorVentaItem).setScale(2, RoundingMode.HALF_UP);
                opGravada = opGravada.add(valorVentaItem);
                totalIgv = totalIgv.add(igvItem);
            } else if ("30".equals(afectacion)) {
                valorUnit = precioUnit;
                valorVentaItem = totalItem;
                igvItem = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
                opInafecta = opInafecta.add(valorVentaItem);
            } else {
                valorUnit = precioUnit;
                valorVentaItem = totalItem;
                igvItem = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
                opExonerada = opExonerada.add(valorVentaItem);
            }
            importeTotal = importeTotal.add(totalItem);

            ComprobanteDetalleModel cd = new ComprobanteDetalleModel();
            cd.setComprobante(comp);
            cd.setTexto(txt);
            cd.setOrden(orden++);
            cd.setUnidadMedida(unidad);
            cd.setCantidad(cant);
            cd.setCodigoProducto(codProd);
            cd.setDescripcion(txt.getTitulo() + " - " + txt.getEditorial());
            cd.setValorUnitario(valorUnit);
            cd.setPrecioUnitario(precioUnit);
            cd.setTipoAfectacionIgv(afectacion);
            cd.setIgvItem(igvItem);
            cd.setValorVentaItem(valorVentaItem);
            cd.setTotalItem(totalItem);
            detalleCompRepo.save(cd);
        }

        comp.setOpGravada(opGravada.setScale(2, RoundingMode.HALF_UP));
        comp.setOpExonerada(opExonerada.setScale(2, RoundingMode.HALF_UP));
        comp.setOpInafecta(opInafecta.setScale(2, RoundingMode.HALF_UP));
        comp.setTotalIgv(totalIgv.setScale(2, RoundingMode.HALF_UP));
        comp.setImporteTotal(importeTotal.setScale(2, RoundingMode.HALF_UP));
        comp.setEstadoSunat("ACEPTADO");
        comp.setCodigoRespuestaSunat("0");
        comp.setMensajeRespuestaSunat("La " + tipo.getDescripcion() + " numero " + numeroCompleto + ", ha sido aceptada");
        comp.setHashCpe(generarHash(empresa.getRuc() + "|" + tipoCod + "|" + numeroCompleto + "|" + importeTotal + "|" + ahora));
        comp.setFechaRespuestaSunat(ahora);

        return comprobanteRepo.save(comp);
    }

    @Transactional
    public ComprobanteElectronicoModel emitirNota(Long idComprobanteRef, String tipoNota, Long idMotivo,
            String sustento, BigDecimal montoAjuste) {
        if (!"07".equals(tipoNota) && !"08".equals(tipoNota)) {
            throw new RuntimeException("Tipo de nota inválido (use 07 para NC o 08 para ND)");
        }
        ComprobanteElectronicoModel ref = comprobanteRepo.findById(idComprobanteRef)
                .orElseThrow(() -> new RuntimeException("Comprobante de referencia no encontrado"));
        String tipoRef = ref.getTipoComprobante().getCodigo();
        if (!"01".equals(tipoRef) && !"03".equals(tipoRef)) {
            throw new RuntimeException("Solo se puede emitir NC/ND sobre una Boleta o Factura");
        }

        SunatTipoComprobanteModel tipo = tipoCompRepo.findById(tipoNota).get();
        SunatMotivoNotaModel motivo = motivoRepo.findById(idMotivo)
                .orElseThrow(() -> new RuntimeException("Motivo SUNAT no encontrado"));

        String serieStr;
        if ("07".equals(tipoNota)) {
            serieStr = "01".equals(tipoRef) ? "FC01" : "BC01";
        } else {
            serieStr = "01".equals(tipoRef) ? "FD01" : "BD01";
        }

        SerieCorrelativoModel serie = serieRepo.findBySerie(serieStr)
                .orElseThrow(() -> new RuntimeException("Serie no configurada: " + serieStr));
        int nuevoCorrelativo = serie.getCorrelativoActual() + 1;
        serie.setCorrelativoActual(nuevoCorrelativo);
        serieRepo.save(serie);

        String numeroCompleto = serieStr + "-" + String.format("%08d", nuevoCorrelativo);
        LocalDateTime ahora = LocalDateTime.now();

        ComprobanteElectronicoModel nota = new ComprobanteElectronicoModel();
        nota.setVenta(ref.getVenta());
        nota.setEmpresa(ref.getEmpresa());
        nota.setCliente(ref.getCliente());
        nota.setTipoComprobante(tipo);
        nota.setSerie(serieStr);
        nota.setCorrelativo(nuevoCorrelativo);
        nota.setNumeroCompleto(numeroCompleto);
        nota.setFechaEmision(ahora);
        nota.setMoneda(ref.getMoneda());
        nota.setComprobanteReferencia(ref);
        nota.setMotivoNota(motivo);
        nota.setSustentoNota(sustento != null && !sustento.isBlank() ? sustento : motivo.getDescripcion());
        nota.setOpGravada(BigDecimal.ZERO);
        nota.setOpExonerada(BigDecimal.ZERO);
        nota.setOpInafecta(BigDecimal.ZERO);
        nota.setTotalIgv(BigDecimal.ZERO);
        nota.setImporteTotal(BigDecimal.ZERO);
        nota.setEstadoSunat("PENDIENTE");
        nota = comprobanteRepo.save(nota);

        if (montoAjuste != null && montoAjuste.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal total = montoAjuste.setScale(2, RoundingMode.HALF_UP);
            ComprobanteDetalleModel cd = new ComprobanteDetalleModel();
            cd.setComprobante(nota);
            cd.setOrden(1);
            cd.setUnidadMedida("ZZ");
            cd.setCantidad(BigDecimal.ONE.setScale(4, RoundingMode.HALF_UP));
            cd.setCodigoProducto("AJUSTE");
            cd.setDescripcion(nota.getSustentoNota());
            cd.setValorUnitario(total.setScale(6, RoundingMode.HALF_UP));
            cd.setPrecioUnitario(total.setScale(6, RoundingMode.HALF_UP));
            cd.setTipoAfectacionIgv("20");
            cd.setIgvItem(BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP));
            cd.setValorVentaItem(total);
            cd.setTotalItem(total);
            detalleCompRepo.save(cd);

            nota.setOpExonerada(total);
            nota.setImporteTotal(total);
        } else {
            List<ComprobanteDetalleModel> origDetalles = detalleCompRepo
                    .findByComprobanteIdComprobanteOrderByOrdenAsc(ref.getIdComprobante());
            for (ComprobanteDetalleModel od : origDetalles) {
                ComprobanteDetalleModel cd = new ComprobanteDetalleModel();
                cd.setComprobante(nota);
                cd.setTexto(od.getTexto());
                cd.setOrden(od.getOrden());
                cd.setUnidadMedida(od.getUnidadMedida());
                cd.setCantidad(od.getCantidad());
                cd.setCodigoProducto(od.getCodigoProducto());
                cd.setDescripcion(od.getDescripcion());
                cd.setValorUnitario(od.getValorUnitario());
                cd.setPrecioUnitario(od.getPrecioUnitario());
                cd.setTipoAfectacionIgv(od.getTipoAfectacionIgv());
                cd.setIgvItem(od.getIgvItem());
                cd.setValorVentaItem(od.getValorVentaItem());
                cd.setTotalItem(od.getTotalItem());
                detalleCompRepo.save(cd);
            }
            nota.setOpGravada(ref.getOpGravada());
            nota.setOpExonerada(ref.getOpExonerada());
            nota.setOpInafecta(ref.getOpInafecta());
            nota.setTotalIgv(ref.getTotalIgv());
            nota.setImporteTotal(ref.getImporteTotal());
        }

        nota.setEstadoSunat("ACEPTADO");
        nota.setCodigoRespuestaSunat("0");
        nota.setMensajeRespuestaSunat("La " + tipo.getDescripcion() + " numero " + numeroCompleto + ", ha sido aceptada");
        nota.setHashCpe(generarHash(ref.getEmpresa().getRuc() + "|" + tipoNota + "|" + numeroCompleto + "|" + nota.getImporteTotal() + "|" + ahora));
        nota.setFechaRespuestaSunat(ahora);

        if ("07".equals(tipoNota) && ("01".equals(motivo.getCodigo()) || "02".equals(motivo.getCodigo()) || "06".equals(motivo.getCodigo()))) {
            ref.setEstadoSunat("ANULADO");
            comprobanteRepo.save(ref);
        }

        return comprobanteRepo.save(nota);
    }

    private String generarHash(String texto) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(texto.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(digest);
        } catch (Exception e) {
            return "HASH-SUNAT-LOCAL";
        }
    }
}