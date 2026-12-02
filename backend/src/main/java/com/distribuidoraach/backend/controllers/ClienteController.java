package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.ClienteModel;
import com.distribuidoraach.backend.services.ClienteService;

@RestController
@RequestMapping("clientes")
public class ClienteController {

    @Autowired
    ClienteService clienteService;

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping
    public ArrayList<ClienteModel> listartodos() {
        return this.clienteService.listarTodos();
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/{id}")
    public Optional<ClienteModel> listarporid(@PathVariable("id") Long id) {
        return this.clienteService.listarId(id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/documento/{doc}")
    public Optional<ClienteModel> buscardocumento(@PathVariable("doc") String doc) {
        return this.clienteService.buscarDocumento(doc);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/nombre/{nom}")
    public ArrayList<ClienteModel> listarpornombre(@PathVariable("nom") String nom) {
        return this.clienteService.listarNombre(nom);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping
    public ClienteModel registrar(@RequestBody ClienteModel cli) {
        ClienteModel e = new ClienteModel();
        e.setTipoDocumento(cli.getTipoDocumento());
        e.setNumeroDocumento(cli.getNumeroDocumento());
        e.setNombreRazonSocial(cli.getNombreRazonSocial());
        e.setDireccion(cli.getDireccion());
        e.setUbigeo(cli.getUbigeo());
        e.setCorreo(cli.getCorreo());
        e.setTelefono(cli.getTelefono());
        e.setEstado(1);
        return this.clienteService.nuevo(e);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @PutMapping(path = "/{id}")
    public ClienteModel actualizar(@RequestBody ClienteModel cli, @PathVariable("id") Long id) {
        return this.clienteService.actualizar(cli, id);
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @DeleteMapping(path = "/{id}")
    public String eliminar(@PathVariable("id") Long id) {
        boolean ok = this.clienteService.eliminar(id);
        if (ok) {
            return "Registro eliminado";
        } else {
            return "Error en eliminación";
        }
    }
}