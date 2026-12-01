package com.distribuidoraach.backend.security;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.filter.OncePerRequestFilter;

import com.distribuidoraach.backend.repositories.IUsuarioRepository;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import tools.jackson.databind.ObjectMapper;

public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final AuthenticationManager manager;
    private final JwtService jwt;
    private final IUsuarioRepository usuarioRepository;
    private final ObjectMapper json = new ObjectMapper();

    public JwtAuthenticationFilter(AuthenticationManager manager, JwtService jwt,
            IUsuarioRepository usuarioRepository) {
        this.manager = manager;
        this.jwt = jwt;
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !(request.getServletPath().equals("/auth/login") && request.getMethod().equals("POST"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        try {
            LoginRequest body = json.readValue(request.getInputStream(), LoginRequest.class);
            String user = body.username() != null ? body.username() : body.usuarioLogin();
            String pass = body.password() != null ? body.password() : body.contrasena();

            Authentication auth = manager.authenticate(new UsernamePasswordAuthenticationToken(user, pass));
            String token = jwt.generar(auth);

            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.setCharacterEncoding("UTF-8");

            Map<String, Object> resp = new LinkedHashMap<>();
            resp.put("token", token);
            resp.put("tipo", "Bearer");
            resp.put("tipoToken", "JWT");

            usuarioRepository.findByUsuarioLogin(user).ifPresent(u -> {
                resp.put("idUsuario", u.getIdUsuario());
                resp.put("nombres", u.getNombres());
                resp.put("apellidos", u.getApellidos());
                resp.put("rol", u.getRol());
                resp.put("usuarioLogin", u.getUsuarioLogin());
                resp.put("estado", u.getEstado());
            });

            json.writeValue(response.getOutputStream(), resp);
        } catch (AuthenticationException | IllegalArgumentException e) {
            response.setStatus(401);
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.setCharacterEncoding("UTF-8");
            json.writeValue(response.getOutputStream(), Map.of("error", "Credenciales invalidas"));
        }
    }

    public record LoginRequest(String username, String password, String usuarioLogin, String contrasena) {}
}