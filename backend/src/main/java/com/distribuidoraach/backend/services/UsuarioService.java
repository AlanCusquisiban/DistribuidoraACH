package com.distribuidoraach.backend.services;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.distribuidoraach.backend.models.UsuarioModel;
import com.distribuidoraach.backend.repositories.IUsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    IUsuarioRepository usuarioRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    public ArrayList<UsuarioModel> listarTodos() {
        return (ArrayList<UsuarioModel>) usuarioRepository.findAll();
    }

    public UsuarioModel validarLogin(String usuarioLogin, String contrasena) {
        Optional<UsuarioModel> opt = usuarioRepository.findByUsuarioLogin(usuarioLogin);
        if (opt.isPresent()) {
            UsuarioModel u = opt.get();
            if (u.getEstado() == 1 && (passwordEncoder.matches(contrasena, u.getContrasena())
                    || contrasena.equals(u.getContrasena()))) {
                UsuarioModel limpio = new UsuarioModel();
                limpio.setIdUsuario(u.getIdUsuario());
                limpio.setNombres(u.getNombres());
                limpio.setApellidos(u.getApellidos());
                limpio.setRol(u.getRol());
                limpio.setUsuarioLogin(u.getUsuarioLogin());
                limpio.setEstado(u.getEstado());
                return limpio;
            }
        }
        return null;
    }

    public void crearUsuarioInicio(String username, String password, String rol) {
        if (usuarioRepository.existsByUsuarioLogin(username)) {
            return;
        }
        UsuarioModel u = new UsuarioModel();
        u.setNombres("Administrador");
        u.setApellidos("ACH");
        u.setRol(rol);
        u.setUsuarioLogin(username);
        u.setContrasena(passwordEncoder.encode(password));
        u.setEstado(1);
        usuarioRepository.save(u);
    }
}
