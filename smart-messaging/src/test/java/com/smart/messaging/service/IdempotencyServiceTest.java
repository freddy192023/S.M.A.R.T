package com.smart.messaging.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;

import java.sql.Timestamp;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class IdempotencyServiceTest {

    @Mock
    private JdbcTemplate jdbcTemplate;

    @InjectMocks
    private IdempotencyService idempotencyService;

    @Test
    void debeRetornarFalseCuandoElMensajeEsNuevoYSeInsertaCorrectamente() {
        when(jdbcTemplate.update(
                contains("INSERT INTO processed_messages"),
                eq("EVT-001"),
                eq("smart.viajes"),
                eq("smart-viajes-group"),
                any(Timestamp.class)
        )).thenReturn(1);

        boolean duplicado = idempotencyService.esMensajeDuplicado("EVT-001", "smart.viajes", "smart-viajes-group");

        assertFalse(duplicado);
        verify(jdbcTemplate, times(1)).update(anyString(), eq("EVT-001"), eq("smart.viajes"), eq("smart-viajes-group"), any(Timestamp.class));
    }

    @Test
    void debeRetornarTrueCuandoLaBaseDeDatosLanzaDuplicateKeyException() {
        when(jdbcTemplate.update(anyString(), any(), any(), any(), any()))
                .thenThrow(new DuplicateKeyException("PK violation"));

        boolean duplicado = idempotencyService.esMensajeDuplicado("EVT-DUP", "smart.viajes", "smart-viajes-group");

        assertTrue(duplicado);
    }

    @Test
    void debeVerificarConSelectSiOcurreOtraExcepcionYDetectarDuplicado() {
        when(jdbcTemplate.update(anyString(), any(), any(), any(), any()))
                .thenThrow(new RuntimeException("Generic SQL error"));
        when(jdbcTemplate.queryForObject(
                contains("SELECT COUNT(*)"),
                eq(Integer.class),
                eq("EVT-002"),
                eq("smart.reservas"),
                eq("smart-reservas-group")
        )).thenReturn(1);

        boolean duplicado = idempotencyService.esMensajeDuplicado("EVT-002", "smart.reservas", "smart-reservas-group");

        assertTrue(duplicado);
    }

    @Test
    void debeRetornarFalseSinConsultarBdCuandoMessageIdEsNuloOVacio() {
        assertFalse(idempotencyService.esMensajeDuplicado(null, "smart.viajes", "smart-viajes-group"));
        assertFalse(idempotencyService.esMensajeDuplicado("   ", "smart.viajes", "smart-viajes-group"));
        verifyNoInteractions(jdbcTemplate);
    }

    @Test
    void initDebeCrearTablaProcessedMessagesSiNoExiste() {
        idempotencyService.init();

        verify(jdbcTemplate, times(1)).execute(contains("CREATE TABLE IF NOT EXISTS processed_messages"));
    }
}
