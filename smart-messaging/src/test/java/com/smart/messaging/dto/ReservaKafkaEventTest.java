package com.smart.messaging.dto;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class ReservaKafkaEventTest {

    private static Validator validator;

    @BeforeAll
    static void setUpValidator() {
        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    void eventoValidoNoDebeTenerViolacionesYDebeGenerarMetadata() {
        ReservaKafkaEvent evento = new ReservaKafkaEvent(
                "RES-101",
                "VJ-202",
                4,
                "Freddy Rivera",
                "freddy@smart.cl",
                null,
                12000.0
        );

        Set<ConstraintViolation<ReservaKafkaEvent>> violations = validator.validate(evento);

        assertTrue(violations.isEmpty());
        assertNotNull(evento.getEventoId());
        assertFalse(evento.getEventoId().isBlank());
        assertEquals("CREADA", evento.getTipoEvento());
        assertTrue(evento.getTimestamp() > 0);
    }

    @Test
    void asientoMenorOIgualACeroDebeFallarValidacion() {
        ReservaKafkaEvent evento = new ReservaKafkaEvent(
                "RES-101",
                "VJ-202",
                0,
                "Pasajero",
                "pasajero@smart.cl",
                "CONFIRMADA",
                12000.0
        );

        Set<ConstraintViolation<ReservaKafkaEvent>> violations = validator.validate(evento);

        assertFalse(violations.isEmpty());
        assertTrue(violations.stream().anyMatch(v ->
                v.getPropertyPath().toString().equals("asientoNumero") &&
                v.getMessage().contains("mayor a 0")
        ));
    }

    @Test
    void camposObligatoriosNulosOVaciosDebenFallarValidacion() {
        ReservaKafkaEvent evento = new ReservaKafkaEvent();
        evento.setReservaId("");
        evento.setViajeId(null);
        evento.setAsientoNumero(5);

        Set<ConstraintViolation<ReservaKafkaEvent>> violations = validator.validate(evento);

        assertEquals(2, violations.size());
        assertTrue(violations.stream().anyMatch(v -> v.getPropertyPath().toString().equals("reservaId")));
        assertTrue(violations.stream().anyMatch(v -> v.getPropertyPath().toString().equals("viajeId")));
    }
}
