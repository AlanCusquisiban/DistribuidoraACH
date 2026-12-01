package com.distribuidoraach.backend.services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.CajaDiariaModel;
import com.distribuidoraach.backend.models.PagoModel;
import com.distribuidoraach.backend.models.UsuarioModel;
import com.distribuidoraach.backend.repositories.ICajaDiariaRepository;
import com.distribuidoraach.backend.repositories.IPagoRepository;
import com.distribuidoraach.backend.repositories.IUsuarioRepository;

@Service
public class CajaDiariaService {

    @Autowired
    ICajaDiariaRepository cajaRepository;

    @Autowired
    IPagoRepository pagoRepository;

    @Autowired
    IUsuarioRepository usuarioRepository;

    public ArrayList<CajaDiariaModel> listarTodos() {
        return (ArrayList<CajaDiariaModel>) cajaRepository.findAll();
    }

    public ArrayList<PagoModel> listarPagos() {
        return (ArrayList<PagoModel>) pagoRepository.findAll();
    }

    public ArrayList<PagoModel> listarPagosDudosos() {
        return pagoRepository.findByEstadoPago("Dudoso");
    }

    public PagoModel aprobarPago(Long idPago) {
        PagoModel p = pagoRepository.findById(idPago).get();
        p.setEstadoPago("Validado");
        return pagoRepository.save(p);
    }

    public Map<String, Object> calcularResumen() {
        List<PagoModel> pagos = pagoRepository.findAll();
        LocalDate hoy = LocalDate.now();
        BigDecimal totalEfectivo = BigDecimal.ZERO;
        BigDecimal totalDigital = BigDecimal.ZERO;
        int dudosos = 0;

        for (PagoModel p : pagos) {
            if (!p.getVenta().getFechaVenta().toLocalDate().equals(hoy)) {
                continue;
            }
            if ("Dudoso".equalsIgnoreCase(p.getEstadoPago())) {
                dudosos++;
            } else if ("Efectivo".equalsIgnoreCase(p.getMetodoPago())) {
                totalEfectivo = totalEfectivo.add(p.getMonto());
            } else {
                totalDigital = totalDigital.add(p.getMonto());
            }
        }

        Map<String, Object> res = new HashMap<>();
        res.put("totalEfectivoSistema", totalEfectivo);
        res.put("totalDigitalCalculado", totalDigital);
        res.put("pagosDudosos", dudosos);
        return res;
    }

    public CajaDiariaModel cerrarCaja(Long idUsuario, BigDecimal efectivoDeclarado) {
        Map<String, Object> resumen = calcularResumen();
        BigDecimal totalEfectivoSistema = (BigDecimal) resumen.get("totalEfectivoSistema");
        BigDecimal totalDigital = (BigDecimal) resumen.get("totalDigitalCalculado");

        BigDecimal totalGeneral = efectivoDeclarado.add(totalDigital);
        BigDecimal descuadre = efectivoDeclarado.subtract(totalEfectivoSistema);

        UsuarioModel usuario = usuarioRepository.findById(idUsuario).get();
        CajaDiariaModel caja = new CajaDiariaModel();
        caja.setUsuario(usuario);
        caja.setFechaCierre(LocalDateTime.now());
        caja.setTotalEfectivoDeclarado(efectivoDeclarado);
        caja.setTotalDigitalCalculado(totalDigital);
        caja.setTotalGeneral(totalGeneral);
        caja.setDescuadre(descuadre);
        caja.setEstadoCaja("Cerrada");

        return cajaRepository.save(caja);
    }
}