package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.EmpresaEmisoraModel;
import com.distribuidoraach.backend.models.SerieCorrelativoModel;
import com.distribuidoraach.backend.models.SunatMotivoNotaModel;
import com.distribuidoraach.backend.models.SunatTipoAfectacionIgvModel;
import com.distribuidoraach.backend.models.SunatTipoComprobanteModel;
import com.distribuidoraach.backend.models.SunatTipoDocumentoModel;
import com.distribuidoraach.backend.models.SunatUnidadMedidaModel;
import com.distribuidoraach.backend.repositories.IEmpresaEmisoraRepository;
import com.distribuidoraach.backend.repositories.ISerieCorrelativoRepository;
import com.distribuidoraach.backend.repositories.ISunatMotivoNotaRepository;
import com.distribuidoraach.backend.repositories.ISunatTipoAfectacionIgvRepository;
import com.distribuidoraach.backend.repositories.ISunatTipoComprobanteRepository;
import com.distribuidoraach.backend.repositories.ISunatTipoDocumentoRepository;
import com.distribuidoraach.backend.repositories.ISunatUnidadMedidaRepository;

@RestController
@RequestMapping("catalogos")
public class CatalogoSunatController {

    @Autowired
    ISunatTipoComprobanteRepository tipoComprobanteRepo;

    @Autowired
    ISunatTipoDocumentoRepository tipoDocumentoRepo;

    @Autowired
    ISunatUnidadMedidaRepository unidadRepo;

    @Autowired
    ISunatTipoAfectacionIgvRepository afectacionRepo;

    @Autowired
    ISunatMotivoNotaRepository motivoRepo;

    @Autowired
    IEmpresaEmisoraRepository empresaRepo;

    @Autowired
    ISerieCorrelativoRepository serieRepo;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/tipos-comprobante")
    public ArrayList<SunatTipoComprobanteModel> tiposComprobante() {
        return (ArrayList<SunatTipoComprobanteModel>) tipoComprobanteRepo.findAll();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/tipos-documento")
    public ArrayList<SunatTipoDocumentoModel> tiposDocumento() {
        return (ArrayList<SunatTipoDocumentoModel>) tipoDocumentoRepo.findAll();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/unidades")
    public ArrayList<SunatUnidadMedidaModel> unidades() {
        return (ArrayList<SunatUnidadMedidaModel>) unidadRepo.findAll();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/afectaciones")
    public ArrayList<SunatTipoAfectacionIgvModel> afectaciones() {
        return (ArrayList<SunatTipoAfectacionIgvModel>) afectacionRepo.findAll();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/motivos/{tipo}")
    public ArrayList<SunatMotivoNotaModel> motivos(@PathVariable("tipo") String tipo) {
        return motivoRepo.findByTipoComprobante(tipo);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/empresa")
    public EmpresaEmisoraModel empresa() {
        return empresaRepo.findById(1L).orElse(null);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/series")
    public ArrayList<SerieCorrelativoModel> series() {
        return (ArrayList<SerieCorrelativoModel>) serieRepo.findAll();
    }
}