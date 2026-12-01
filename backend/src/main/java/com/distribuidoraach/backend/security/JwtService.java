package com.distribuidoraach.backend.security;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
    private final JwtEncoder encoder;
    private final JwtDecoder decoder;
    private final long duraciontoken;

    public JwtService(JwtEncoder encoder, JwtDecoder decoder,
            @Value("${app.jwt.duration-minutes}") long duraciontoken) {
        this.encoder = encoder;
        this.decoder = decoder;
        this.duraciontoken = duraciontoken;
    }

    public String generar(Authentication authentication) {
        Instant hoy = Instant.now();

        List<String> roles = authentication.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .toList();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("distribuidoraach")
                .subject(authentication.getName())
                .issuedAt(hoy)
                .expiresAt(hoy.plus(duraciontoken, ChronoUnit.MINUTES))
                .claim("roles", roles)
                .build();

        return encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims))
                .getTokenValue();
    }

    public Jwt validar(String token) {
        return decoder.decode(token);
    }
}