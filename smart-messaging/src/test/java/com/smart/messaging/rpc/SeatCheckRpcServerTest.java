package com.smart.messaging.rpc;

import com.rabbitmq.client.Channel;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageProperties;

import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class SeatCheckRpcServerTest {

    @Mock
    private Channel channel;

    private SeatCheckRpcServer seatCheckRpcServer;

    @BeforeEach
    void setUp() {
        seatCheckRpcServer = new SeatCheckRpcServer();
    }

    private Message crearMensaje(String body) {
        return new Message(body.getBytes(StandardCharsets.UTF_8), new MessageProperties());
    }

    @Test
    void debeResponderDisponibleYConfirmarAckCuandoAsientoEsPar() throws Exception {
        Message message = crearMensaje("V-001:4");

        String respuesta = seatCheckRpcServer.verificarAsiento(message, channel, 1L);

        assertEquals("DISPONIBLE:V-001:4", respuesta);
        verify(channel).basicAck(1L, false);
    }

    @Test
    void debeResponderOcupadoYConfirmarAckCuandoAsientoEsImpar() throws Exception {
        Message message = crearMensaje("V-001:5");

        String respuesta = seatCheckRpcServer.verificarAsiento(message, channel, 2L);

        assertEquals("OCUPADO:V-001:5", respuesta);
        verify(channel).basicAck(2L, false);
    }

    @Test
    void debeResponderErrorFormatoInvalidoCuandoFaltaSeparador() throws Exception {
        Message message = crearMensaje("V001_sin_dos_puntos");

        String respuesta = seatCheckRpcServer.verificarAsiento(message, channel, 3L);

        assertEquals("ERROR:formato_invalido", respuesta);
        verify(channel).basicAck(3L, false);
    }

    @Test
    void debeResponderErrorAsientoInvalidoCuandoAsientoNoEsNumerico() throws Exception {
        Message message = crearMensaje("V-001:ABC");

        String respuesta = seatCheckRpcServer.verificarAsiento(message, channel, 4L);

        assertEquals("ERROR:asiento_invalido", respuesta);
        verify(channel).basicAck(4L, false);
    }
}
