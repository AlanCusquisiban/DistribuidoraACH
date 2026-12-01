package com.distribuidoraach.backend.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.distribuidoraach.backend.models.FeriaEscolarModel;
import com.distribuidoraach.backend.models.InventarioFeriaModel;
import com.distribuidoraach.backend.models.InventarioModel;
import com.distribuidoraach.backend.models.TextoEscolarModel;
import com.distribuidoraach.backend.repositories.IFeriaEscolarRepository;
import com.distribuidoraach.backend.repositories.IInventarioFeriaRepository;
import com.distribuidoraach.backend.repositories.IInventarioRepository;
import com.distribuidoraach.backend.repositories.ITextoEscolarRepository;

@Service
public class InventarioService {

    @Autowired
    IInventarioRepository inventarioRepository;

    @Autowired
    IInventarioFeriaRepository inventarioFeriaRepository;

    @Autowired
    IFeriaEscolarRepository feriaRepository;

    @Autowired
    ITextoEscolarRepository textoRepository;

    public ArrayList<InventarioModel> listarCentral() {
        return (ArrayList<InventarioModel>) inventarioRepository.findAll();
    }

    public ArrayList<InventarioFeriaModel> listarFerias() {
        return (ArrayList<InventarioFeriaModel>) inventarioFeriaRepository.findAll();
    }

    public ArrayList<InventarioFeriaModel> listarPorFeria(Long idFeria) {
        return inventarioFeriaRepository.findByFeriaIdFeria(idFeria);
    }

    @Transactional
    public String transferirAFeria(Long idTexto, Long idFeria, int cantidad) {
        Optional<InventarioModel> optCentral = inventarioRepository.findByTextoIdTextoAndTipoAlmacen(idTexto, "CENTRAL");
        if (optCentral.isEmpty()) {
            return "No existe registro de stock central para este libro";
        }
        InventarioModel central = optCentral.get();
        if (cantidad <= 0 || central.getStockActual() < cantidad) {
            return "Stock insuficiente en almacén central";
        }

        central.setStockActual(central.getStockActual() - cantidad);
        central.setUltimaActualizacion(LocalDateTime.now());
        inventarioRepository.save(central);

        Optional<InventarioFeriaModel> optFeria = inventarioFeriaRepository.findByFeriaIdFeriaAndTextoIdTexto(idFeria, idTexto);
        InventarioFeriaModel invFeria;
        if (optFeria.isPresent()) {
            invFeria = optFeria.get();
            invFeria.setStockActual(invFeria.getStockActual() + cantidad);
        } else {
            FeriaEscolarModel feria = feriaRepository.findById(idFeria).get();
            TextoEscolarModel texto = textoRepository.findById(idTexto).get();
            invFeria = new InventarioFeriaModel();
            invFeria.setFeria(feria);
            invFeria.setTexto(texto);
            invFeria.setStockActual(cantidad);
        }
        inventarioFeriaRepository.save(invFeria);
        return "Transferencia realizada";
    }

    @Transactional
    public String registrarDevolucion(Long idTexto, Long idFeria, int cantidadBuena, int cantidadDanada) {
        int total = cantidadBuena + cantidadDanada;
        Optional<InventarioFeriaModel> optFeria = inventarioFeriaRepository.findByFeriaIdFeriaAndTextoIdTexto(idFeria, idTexto);
        if (optFeria.isEmpty()) {
            return "No existe stock registrado en esa feria";
        }
        InventarioFeriaModel invFeria = optFeria.get();
        if (total <= 0 || invFeria.getStockActual() < total) {
            return "La cantidad devuelta supera el stock de la feria";
        }

        invFeria.setStockActual(invFeria.getStockActual() - total);
        inventarioFeriaRepository.save(invFeria);

        if (cantidadBuena > 0) {
            InventarioModel central = inventarioRepository.findByTextoIdTextoAndTipoAlmacen(idTexto, "CENTRAL").get();
            central.setStockActual(central.getStockActual() + cantidadBuena);
            central.setUltimaActualizacion(LocalDateTime.now());
            inventarioRepository.save(central);
        }

        return "Devolución registrada (Reingresados: " + cantidadBuena + ", Merma: " + cantidadDanada + ")";
    }
}