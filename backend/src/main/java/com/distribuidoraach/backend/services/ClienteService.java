package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.ClienteModel;
import com.distribuidoraach.backend.repositories.IClienteRepository;

@Service
public class ClienteService {

    @Autowired
    IClienteRepository clienteRepository;

    public ArrayList<ClienteModel> listarTodos() {
        return (ArrayList<ClienteModel>) clienteRepository.findAll();
    }

    public Optional<ClienteModel> listarId(Long id) {
        return clienteRepository.findById(id);
    }

    public Optional<ClienteModel> buscarDocumento(String doc) {
        return clienteRepository.findByNumeroDocumento(doc);
    }

    public ArrayList<ClienteModel> listarNombre(String nombre) {
        return clienteRepository.findByNombreRazonSocialContaining(nombre);
    }

    public ClienteModel nuevo(ClienteModel cliente) {
        return clienteRepository.save(cliente);
    }

    public ClienteModel actualizar(ClienteModel c, Long id) {
        ClienteModel r = clienteRepository.findById(id).get();
        r.setTipoDocumento(c.getTipoDocumento());
        r.setNumeroDocumento(c.getNumeroDocumento());
        r.setNombreRazonSocial(c.getNombreRazonSocial());
        r.setDireccion(c.getDireccion());
        r.setUbigeo(c.getUbigeo());
        r.setCorreo(c.getCorreo());
        r.setTelefono(c.getTelefono());
        r.setEstado(c.getEstado());
        clienteRepository.save(r);
        return r;
    }

    public boolean eliminar(Long id) {
        try {
            clienteRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}