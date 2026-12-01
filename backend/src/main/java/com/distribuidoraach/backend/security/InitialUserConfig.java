package com.distribuidoraach.backend.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.distribuidoraach.backend.services.UsuarioService;

@Configuration
public class InitialUserConfig {
    @Bean
    ApplicationRunner initialUser(UsuarioService users,
            @Value("${app.bootstrap.username}") String username,
            @Value("${app.bootstrap.password}") String password) {
        return args -> {
            if (!username.isBlank() && !password.isBlank()) {
                users.crearUsuarioInicio(username, password, "ADMINISTRADOR");
            }
        };
    }
}