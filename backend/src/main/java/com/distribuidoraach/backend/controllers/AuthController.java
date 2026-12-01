package com.distribuidoraach.backend.controllers;

import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.distribuidoraach.backend.models.UsuarioModel;
import com.distribuidoraach.backend.services.UsuarioService;

@RestController
@RequestMapping("auth")
public class AuthController {

    @Autowired
    UsuarioService usuarioService;

    @CrossOrigin(origins = "http://localhost:4200")
    @PostMapping(path = "/login")
    public ResponseEntity<?> login(@RequestBody UsuarioModel datos) {
        UsuarioModel u = this.usuarioService.validarLogin(datos.getUsuarioLogin(), datos.getContrasena());
        if (u != null) {
            return ResponseEntity.ok(u);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Usuario o contraseña incorrectos");
    }

    @CrossOrigin(origins = "http://localhost:4200")
    @GetMapping(path = "/usuarios")
    public ArrayList<UsuarioModel> listartodos() {
        return this.usuarioService.listarTodos();
    }
}