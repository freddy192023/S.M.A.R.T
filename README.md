# 🚍 S.M.A.R.T — Smart Mobility & Administration Resource Technology

<div align="center">

![Version](https://img.shields.io/badge/versión-2.2.0-00d2c4?style=for-the-badge&labelColor=0a0e1a)
![Stack](https://img.shields.io/badge/React_19-TypeScript_6-3178c6?style=for-the-badge&labelColor=0a0e1a)
![Backend](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?style=for-the-badge&labelColor=0a0e1a)
![Messaging](https://img.shields.io/badge/RabbitMQ-Spring_Boot_3-FF6600?style=for-the-badge&labelColor=0a0e1a)
![Kafka](https://img.shields.io/badge/Apache_Kafka-Docker-231F20?style=for-the-badge&labelColor=0a0e1a)
![Deploy](https://img.shields.io/badge/Vercel-Producción-000000?style=for-the-badge&labelColor=0a0e1a)
![License](https://img.shields.io/badge/Licencia-MIT-green?style=for-the-badge&labelColor=0a0e1a)

**Plataforma inteligente de gestión y reserva de transporte privado de pasajeros**

🌐 [Ver Demo en Vivo](https://s-m-a-r-t-six.vercel.app) · 📂 [Repositorio GitHub](https://github.com/freddy192023/S.M.A.R.T)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Problema que Resuelve](#-problema-que-resuelve)
- [Proceso Principal del Sistema](#-proceso-principal-del-sistema)
- [Tipos de Usuarios y Roles](#-tipos-de-usuarios-y-roles-rbac)
- [Módulos del Sistema](#-módulos-del-sistema)
- [Sistema de Asientos](#-sistema-de-asientos-nuevo)
- [Sistema de Reservas](#-sistema-de-reservas-nuevo)
- [Arquitectura del Software](#️-arquitectura-del-software)
- [Módulo de Mensajería RabbitMQ (EP3 / EP4)](#-módulo-de-mensajería-rabbitmq--evaluación-cloud-native-ep3--ep4)
- [Módulo de Streaming Apache Kafka, Resiliencia y Seguridad JWT (EP5)](#-módulo-de-streaming-apache-kafka-resiliencia-y-seguridad-jwt-ep5-nuevo)
- [Stack Tecnológico](#-stack-tecnológico)
- [Base de Datos](#️-base-de-datos)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos de Software](#-requisitos-de-software)
- [Cómo Ejecutar Localmente](#-cómo-ejecutar-localmente)
- [Hoja de Ruta](#-hoja-de-ruta--roadmap)
- [Información del Proyecto](#-información-del-proyecto)
- [Historial de Versiones](#-historial-de-versiones)

---

##  Descripción General

**S.M.A.R.T.** es una plataforma web destinada a la gestión integral de una empresa de transporte privado de pasajeros.

El sistema permite a la empresa administrar sus **buses, conductores, rutas, paraderos y viajes programados**, mientras que los pasajeros pueden consultar los viajes disponibles, seleccionar un asiento y realizar una reserva de forma digital para viajar en una fecha y horario determinados.

La plataforma centraliza toda la operación de la empresa y entrega al pasajero una experiencia completamente digital para consultar disponibilidad y reservar su viaje.

> 🚀 **S.M.A.R.T.** está diseñado bajo una arquitectura moderna de software, aplicando buenas prácticas de desarrollo web, modularización, tipado seguro con TypeScript y arquitectura cloud altamente escalable.

---

## 🎯 Problema que Resuelve

Las empresas de transporte privado enfrentan dificultades para administrar de manera centralizada sus vehículos, conductores, rutas y viajes. Un proceso basado en consultas presenciales, llamadas telefónicas o registros manuales dificulta conocer rápidamente:

- Qué viajes están disponibles y en qué horarios.
- Cuántos asientos quedan libres en cada bus.
- Qué bus y conductor realizará un viaje determinado.
- Qué pasajeros tienen una reserva confirmada.
- Cuál es la ocupación real de la flota.

### 💡 Solución propuesta

S.M.A.R.T. centraliza toda esta información en una única plataforma web accesible desde cualquier dispositivo.

| Problema                               | Solución S.M.A.R.T.                          |
| -------------------------------------- | -------------------------------------------- |
| Administración manual de buses         | Módulo de gestión de flota con CRUD completo |
| Información dispersa de conductores    | Registro centralizado de conductores         |
| Rutas desorganizadas                   | Gestión de rutas y paraderos                 |
| Programación manual de viajes          | Módulo de programación de viajes             |
| Dificultad para conocer disponibilidad | Sistema de disponibilidad de asientos        |
| Reservas realizadas manualmente        | Reserva digital con selección de asiento     |
| Falta de información operacional       | Dashboard adaptativo y reportes              |
| Acceso sin restricciones               | Sistema RBAC con 4 roles                     |
| Información dispersa                   | Base de datos PostgreSQL en la nube          |

---

## 📖 Manual de Flujo Operacional (Guía de Uso del Sistema)

Para que el sistema **S.M.A.R.T.** funcione de forma integrada y sin interrupciones, los Operadores y Administradores deben seguir la siguiente secuencia lógica de **6 pasos conectados**:

```
 ┌────────────────┐      ┌────────────────┐      ┌────────────────┐
 │ 1. REGISTRAR   │ ───► │ 2. REGISTRAR   │ ───► │ 3. CREAR       │
 │    BUSES       │      │    CONDUCTORES │      │    RUTAS       │
 └────────────────┘      └────────────────┘      └────────────────┘
         │                                               │
         ▼                                               ▼
 ┌────────────────┐      ┌────────────────┐      ┌────────────────┐
 │ 6. EJECUCIÓN   │ ◄─── │ 5. PROGRAMAR   │ ◄─── │ 4. ASIGNAR     │
 │    CONDUCTOR   │      │    EL VIAJE    │      │    PARADEROS   │
 └────────────────┘      └────────────────┘      └────────────────┘
```

### 🔹 Paso 1: Registrar Buses en Flota (`Módulo Buses`)
* **Acción:** Ingresar los vehículos disponibles en la empresa (Patente ej: `ABCD-12`, Marca `Mercedes-Benz`, Modelo `Sprinter`, Año `2024` y Capacidad `40 pasajeros`).
* **Finalidad:** Disponer de inventario de vehículos activos para asignar a los viajes.

### 🔹 Paso 2: Registrar Conductores Autorizados (`Módulo Conductores`)
* **Acción:** Dar de alta a los choferes autorizados (Nombre completo, N° Licencia, Vencimiento de Licencia, Teléfono y Bus asignado opcional).
* **Finalidad:** Tener personal capacitado y activo para conducir las unidades.

### 🔹 Paso 3: Crear Rutas y Trayectos (`Módulo Rutas`)
* **Acción:** Configurar los recorridos interurbanos o corporativos especificando Origen (`Santiago Central`), Destino (`Valparaíso`), Distancia en KM y Duración estimada en minutos.
* **Finalidad:** Definir los caminos principales que conectan los puntos de viaje.

### 🔹 Paso 4: Asignar Paraderos Intermedios (`Módulo Paraderos`)
* **Acción:** Si la ruta es extensa o requiere paradas intermedias de subida/bajada de pasajeros, registrar cada parada asignándola a su Ruta correspondiente y orden de secuencia (`Parada N° 1: Pajaritos`, `Parada N° 2: Quilicura`).
* **Finalidad:** Que tanto el conductor como el pasajero conozcan la secuencia exacta del recorrido.

### 🔹 Paso 5: Programar el Viaje (`Módulo Viajes` - Conexión Total)
* **Acción:** El operador une todos los componentes creados en los pasos previos en un solo registro:
  1. Selecciona la **Ruta**.
  2. Asigna un **Bus** disponible.
  3. Asigna un **Conductor** activo.
  4. Selecciona la **Fecha y Hora exacta de Salida**.
  5. Define el **Precio del Pasaje (S/)**.
* **Resultado:** El viaje queda publicado automáticamente para reserva y selección de asientos por los pasajeros.

### 🔹 Paso 6: Control del Conductor y Check-in (`Consola Conductor`)
* **Acción:** El chofer ingresa a su panel, presiona `▶ Iniciar Viaje`, consulta la secuencia de Paraderos y abre el `📋 Manifiesto de Pasajeros` para realizar el check-in (`✓ Marcar Abordado`) al subir cada pasajero al bus.

---

## 🔄 Proceso Principal del Sistema

El proceso más importante de S.M.A.R.T. es la **reserva de un viaje**, que demuestra que el sistema no es solo un CRUD, sino que tiene un flujo de negocio completo.

```
              EMPRESA DE TRANSPORTE
                      │
                      ▼
         Administra buses, conductores y rutas
                      │
                      ▼
              Programa viajes
                      │
                      ▼
          PUBLICA VIAJES DISPONIBLES
                      │
                      ▼
                  PASAJERO
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
  Inicia sesión           Busca origen/destino/fecha
          │                       │
          └───────────┬───────────┘
                      ▼
             Selecciona un viaje
                      │
                      ▼
           Consulta disponibilidad
                      │
                      ▼
             Selecciona asiento
                      │
                      ▼
             Revisa información
                      │
                      ▼
             Confirma reserva
                      │
                      ▼
              Pago simulado
                      │
                      ▼
           Reserva confirmada ✅
                      │
                      ▼
          Genera comprobante PDF
```

---

## 👥 Tipos de Usuarios y Roles (RBAC)

S.M.A.R.T. implementa un **Control de Acceso Basado en Roles** con 4 niveles jerárquicos. Los roles se asignan al momento del registro y determinan qué módulos y acciones están disponibles para cada usuario.

| Rol | Nivel | Acceso |
|---|---|---|
| **🔴 Administrador** | Total | Todos los módulos, usuarios, reportes y configuración |
| **🟠 Operador** | Gestión | Buses, conductores, rutas, viajes, paraderos, reservas |
| **🟡 Conductor** | Operativo | Viajes asignados, ruta, pasajeros del viaje, perfil |
| **🟢 Pasajero** | Reservas | Buscar viajes, seleccionar asiento, reservar, mis reservas |

### 🔴 Administrador

Responsable de la administración completa del sistema. Tiene acceso total a todos los módulos incluyendo gestión de usuarios, roles, reportes y configuración general del sistema.

### 🟠 Operador

Responsable de la operación diaria de la empresa. Registra y modifica buses, conductores, rutas y paraderos, programa viajes, asigna buses y conductores, y consulta reservas y reportes operacionales.

### 🟡 Conductor

Responsable de los viajes que tenga asignados. Puede ver su itinerario, consultar la ruta y los horarios, revisar la información del bus y consultar los pasajeros con reserva en cada viaje. También puede cambiar el estado de un viaje según corresponda.

### 🟢 Pasajero

Usuario final del sistema. Puede registrarse, iniciar sesión, buscar viajes por origen, destino y fecha, ver disponibilidad de asientos, seleccionar un asiento, realizar y cancelar reservas, y ver el detalle de sus viajes con el comprobante correspondiente.

### Implementación técnica:
- **Sidebar dinámico**: cada ítem del menú tiene un array `roles[]` que filtra la visibilidad.
- **Guardia de rutas en App.tsx**: un mapa `roleAccess` verifica el permiso antes de renderizar cada vista.
- **Dashboard adaptativo**: las tarjetas de estadísticas y accesos rápidos se adaptan según el rol.
- **Registro condicional**: al seleccionar "Conductor" aparecen campos adicionales (licencia, vencimiento, teléfono).

---

## 📦 Módulos del Sistema

### 🚌 Gestión de Buses

Módulo principal para administrar la flota de la empresa. Cada bus registra:

- Patente, marca, modelo y año
- Capacidad (número de asientos)
- Estado operativo

```
Estados: Disponible → En Mantención → Fuera de Servicio
```

> El sistema impide programar viajes con buses que estén fuera de servicio.

---

### 👨‍✈️ Gestión de Conductores

Registro centralizado de todos los conductores de la empresa:

- Nombre, correo, teléfono
- Número y fecha de vencimiento de licencia
- Estado actual

```
Estados: Activo → En Viaje → Inactivo
```

> Antes de asignar un conductor a un viaje se verifica que esté disponible.

---

### 🗺️ Gestión de Rutas y Paraderos

Las rutas representan los recorridos ofrecidos por la empresa. Cada ruta incluye:

- Origen y destino
- Distancia (km) y duración estimada
- Estado de la ruta

Además, cada ruta puede tener múltiples **paraderos** ordenados secuencialmente:

```
Origen
  │
  ▼
Paradero 1
  │
  ▼
Paradero 2
  │
  ▼
Destino
```

---

### 🚍 Programación de Viajes

Un **viaje** es una instancia concreta de una ruta en una fecha y horario determinados. El operador configura:

```
Ruta + Bus + Conductor + Fecha + Hora de salida + Precio → Viaje programado
```

Estados posibles:

```
Programado → En Curso → Finalizado
                      ↘ Cancelado
```

---

### 🔎 Búsqueda de Viajes (Pasajero)

El pasajero tiene una pantalla dedicada para buscar viajes disponibles:

- **Filtros**: Origen · Destino · Fecha
- **Resultados**: horario, precio, asientos disponibles y bus asignado

```
Lima → Huancayo — 15 Septiembre 2026

  08:00 ─────────── S/ 35.00
  Bus: ABC-123 · Asientos disponibles: 18
  [Seleccionar viaje →]
```

---

### 📊 Dashboard

El Dashboard es el panel central del sistema y se adapta según el rol:

**Administrador / Operador**
- Cantidad de buses, conductores activos, viajes programados y en curso
- Total de reservas, asientos ocupados y disponibles
- Porcentaje de utilización de la flota

**Pasajero**
- Próximos viajes con reserva activa
- Historial de viajes realizados
- Acceso rápido para buscar nuevos viajes

---

### 📈 Reportes

S.M.A.R.T. incorpora reportes operacionales para la empresa:

| Reporte | Descripción |
|---|---|
| **Viajes por ruta** | Frecuencia de viajes realizados por cada ruta |
| **Reservas por viaje** | Cantidad de reservas confirmadas por viaje |
| **Utilización de flota** | Porcentaje de ocupación por bus |
| **Ingresos estimados** | Basado en reservas confirmadas y precio del viaje |

---

## 💺 Sistema de Asientos (NUEVO)

Esta es una de las principales novedades de la versión 2.0. Cada bus tiene una distribución de asientos asociada a su capacidad.

```
┌───────────────────────┐
│       CONDUCTOR       │
├─────┬─────┬───┬───────┤
│ 01  │ 02  │   │ 03    │
├─────┼─────┼───┼───────┤
│ 04  │ 05  │   │ 06    │
├─────┼─────┼───┼───────┤
│ 07  │ 08  │   │ 09    │
├─────┼─────┼───┼───────┤
│ 10  │ 11  │   │ 12    │
└─────┴─────┴───┴───────┘
```

Cada asiento tiene un estado visual en tiempo real:

| Estado | Significado |
|---|---|
| 🟢 Disponible | El asiento puede ser seleccionado |
| 🔴 Reservado | El asiento ya tiene una reserva confirmada |
| ⚪ No disponible | El asiento está inhabilitado para ese viaje |

El pasajero puede visualizar la distribución completa del bus y seleccionar un asiento disponible antes de confirmar su reserva.

---

## 🎫 Sistema de Reservas (NUEVO)

El sistema de reservas es el **proceso central de S.M.A.R.T.**

### Flujo de reserva

```
1. Buscar viaje (origen, destino, fecha)
       ↓
2. Seleccionar viaje disponible
       ↓
3. Ver distribución de asientos
       ↓
4. Seleccionar asiento disponible
       ↓
5. Revisar resumen del viaje y precio
       ↓
6. Confirmar pago (simulado)
       ↓
7. Reserva generada y confirmada
       ↓
8. Visualizar comprobante
```

### Información de una reserva

| Campo | Descripción |
|---|---|
| Código de reserva | Identificador único (ej. SMART-000125) |
| Pasajero | Usuario que realizó la reserva |
| Viaje | Ruta, fecha y horario |
| Asiento | Número de asiento seleccionado |
| Precio | Precio del viaje al momento de reservar |
| Estado | Estado actual de la reserva |
| Fecha de reserva | Fecha y hora de la confirmación |

### Estados de una reserva

```
Pendiente → Confirmada → Completada
          ↘ Cancelada
```

### Comprobante de reserva

Una vez confirmada la reserva, el pasajero puede visualizar e imprimir su comprobante:

```
╔══════════════════════════════╗
║         S.M.A.R.T.           ║
║        COMPROBANTE           ║
╠══════════════════════════════╣
║ Reserva: SMART-000125        ║
║ Pasajero: Juan Pérez         ║
║                              ║
║ Origen:   Lima               ║
║ Destino:  Huancayo           ║
║ Fecha:    15/09/2026         ║
║ Hora:     08:00              ║
║ Bus:      ABC-123            ║
║ Asiento:  08                 ║
║ Precio:   S/ 35.00           ║
║                              ║
║ Estado:   CONFIRMADA ✅      ║
╚══════════════════════════════╝
```

### Pago simulado

Para el proyecto académico, el pago se maneja de forma simulada. El flujo muestra el resumen con el precio total y el botón "Confirmar pago", que aprueba automáticamente la transacción y confirma la reserva. Esto permite demostrar el proceso completo sin necesidad de integrar una pasarela de pago real.

---

## 🏗️ Arquitectura del Software

El proyecto sigue una **Arquitectura de Monolito Modular en el Frontend** con **capa de servicios desacoplada** que se comunica con Supabase como Backend-as-a-Service (BaaS).

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENTE (Browser)                         │
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────────┐ │
│  │  Páginas     │  │  Componentes │  │  Contextos Globales     │ │
│  │  Públicas    │  │  Compartidos │  │  • AuthContext          │ │
│  │  • Home      │  │  • Header    │  │  • NotificationContext  │ │
│  │  • About     │  │  • Sidebar   │  │                         │ │
│  │  • Login     │  │  • Common    │  └─────────────────────────┘ │
│  └─────────────┘  └──────────────┘                               │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │              Módulos Administrativos (Privados)              │ │
│  │  Dashboard │ Buses │ Drivers │ Trips │ Routes │ Reports     │ │
│  │  Users │ Roles │ Stops │ Seats │ Reservations │ Profile     │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                              │                                   │
│  ┌───────────────────────────▼─────────────────────────────────┐ │
│  │              Capa de Servicios (Service Layer)               │ │
│  │  busService │ driverService │ routeService │ tripService    │ │
│  │  stopService │ seatService │ reservationService │ profile   │ │
│  └─────────────────────────┬───────────────────────────────────┘ │
└────────────────────────────┼─────────────────────────────────────┘
                             │ HTTPS (REST API)
┌────────────────────────────▼─────────────────────────────────────┐
│                    SUPABASE (Backend-as-a-Service)                │
│                                                                   │
│  ┌──────────────┐  ┌──────────────────────────────────────────┐  │
│  │  Auth (JWT)  │  │              PostgreSQL                   │  │
│  │  • Sign Up   │  │  profiles │ buses │ drivers │ routes     │  │
│  │  • Sign In   │  │  stops │ trips │ seats │ reservations    │  │
│  │  • Sessions  │  │  payments (opcional)                     │  │
│  └──────────────┘  └──────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
                             │
┌────────────────────────────▼─────────────────────────────────────┐
│                   VERCEL (Hosting & Serverless)                   │
│  • Static Site Hosting (SPA)                                     │
│  • Serverless Function: api/logger.js (Logs centralizados)       │
│  • Auto-deploy desde GitHub (branch main)                        │
└──────────────────────────────────────────────────────────────────┘
```

### Principios Arquitectónicos

| Principio | Implementación |
|---|---|
| **Componentización** | Cada módulo de negocio es un componente React aislado con responsabilidad única |
| **State-Driven Routing** | Navegación SPA basada en `window.location.hash`, sin dependencias externas de router |
| **Service Layer Pattern** | Cada tabla de la DB tiene un archivo de servicio dedicado que encapsula las operaciones CRUD |
| **Context API** | Estado global para autenticación y notificaciones sin librerías de state management |
| **Type Safety** | TypeScript con interfaces estrictas para el modelo de dominio |
| **Design System** | CSS modularizado en 3 capas: variables, estilos públicos y estilos del dashboard |

---
## 🐇 Módulo de Mensajería RabbitMQ & Evaluación Cloud Native (EP3 / EP4)

S.M.A.R.T. incorpora una arquitectura de mensajería Cloud Native empresarial de alto rendimiento y tolerancia a fallos, combinando **patrones Síncronos (RPC)** y **Asíncronos (Pub/Sub con Topic Exchange)** mediante **RabbitMQ (CloudAMQP en AWS)**, microservicios en **Java 17 (Spring Boot 3)** contenerizados en **Docker** y productores Serverless en **Vercel**.

> 📖 **Guía Extendida de Pruebas y Postman:** Consulta el documento técnico detallado en [RABBITMQ_DOCS.md](./RABBITMQ_DOCS.md).

---

### 🏛️ Arquitectura de Mensajería Desacoplada

```
           📱 CLIENTE (Web en Vercel / Celular / Postman)
                         │
        ┌────────────────┴────────────────┐
        │                                 │
   (Flujo Web)                      (Flujo Postman / Backend)
        ▼                                 ▼
⚡ Vercel Serverless Functions        🐳 Docker Backend (Spring Boot)
   (/api/confirmar, /cancelar)           (localhost:8080)
        │                                 │
        └────────────────┬────────────────┘
                         ▼ AMQPS (TLS/SSL)
          ☁️ CloudAMQP (RabbitMQ en AWS)
             Exchange: "s.m.a.r.t_exchange" (Topic)
             Exchange DLX: "smart_dlx" (Fanout/Direct)
                         │
     ┌───────────────────┼───────────────────┬───────────────────┐
     │ reserva.creada    │ reserva.cancelada │ viaje.programado  │ log.* / log.error
     ▼                   ▼                   ▼                   ▼
┌──────────────────┐┌──────────────────┐┌──────────────────┐┌──────────────────┐
│reserva_creada_q  ││reserva_cancel_q  ││viaje_programado_q││logs_queue        │
│(TTL 30s + DLX)   ││(TTL 30s + DLX)   ││(TTL 30s + DLX)   ││errors_only_queue │
└────────┬─────────┘└────────┬─────────┘└────────┬─────────┘└────────┬─────────┘
         │                   │                   │                   │
         └───────────────────┼───────────────────┴───────────────────┘
                             ▼ @RabbitListener (ACK Manual / Prefetch = 1)
                  🐳 CONSUMIDORES POR DOMINIO (Docker Java 17)
                     ├── 📧 consumer.notification (EmailConsumer)
                     ├── 📄 consumer.document     (PDFConsumer)
                     ├── 📝 consumer.reservation  (AuditoriaConsumer / AsientoConsumer)
                     ├── 🚍 consumer.trip         (ViajeEventConsumer)
                     ├── 📊 consumer.monitoring   (LogConsumer)
                     └── ☠️ consumer.dlq          (DLQConsumer en smart_dlq)
```

---

### 🔑 Conceptos Técnicos Implementados

1. **Mensajería Síncrona vs. Asíncrona:**
   * **Síncrono (RPC - Request/Reply):** El hilo del emisor se bloquea en espera inmediata de respuesta. Usado en `SeatCheckRpcClient` / `SeatCheckRpcServer` sobre la cola `seat_check_rpc_queue` para verificar la disponibilidad atómica de asientos **antes** de procesar cobros, evitando condiciones de carrera (*race conditions*).
   * **Asíncrono (Pub/Sub):** El emisor publica el evento y retorna inmediatamente (milisegundos). El mensaje se almacena en el broker y los consumidores de Email, PDF y Auditoría lo leen en paralelo sin congelar la interfaz del usuario.
2. **Confirmaciones Explícitas (ACK / NACK manual):**
   * Cada consumidor procesa bajo `acknowledge-mode: manual`.
   * En éxito: invoca `channel.basicAck(deliveryTag, false)` para retirar el mensaje.
   * En excepción: invoca `channel.basicNack(deliveryTag, false, false)` con `requeue: false`, forzando el envío automático al Dead Letter Exchange.
3. **Resiliencia y Reintentos (Exponential Backoff):**
   * Configurado en `application.yml` (`initial-interval: 1000ms`, `multiplier: 2.0`, `max-attempts: 3`) para tolerar microcortes de red antes de descartar el mensaje.
4. **Dead Letter Exchange (DLX) y Dead Letter Queue (DLQ):**
   * Todas las colas derivan mensajes rechazados al exchange `smart_dlx`, quedando retenidos en `smart_dlq` (TTL 24 horas) para inspección por [`DLQConsumer`](./smart-messaging/src/main/java/com/smart/messaging/consumer/dlq/DLQConsumer.java).
5. **Políticas de Retención y TTL (Time-To-Live):**
   * Colas operativas con `x-message-ttl: 30000` (30 segundos) para evitar saturación de memoria en caso de desconexión del backend.
6. **Topic Exchange y Comodines de Auditoría:**
   * El routing key `log.*` canaliza todos los eventos de nivel `info`, `warning` y `error` a `logs_queue`.
   * Los eventos de nivel `log.error` son además duplicados simultáneamente hacia `errors_only_queue` para activar alertas críticas de monitoreo.

---

### 📋 Cumplimiento de la Pauta de Evaluación (EP3 - 100% de Logro)

| Indicador de Evaluación | Ponderación | Estado | Implementación en Código |
|---|:---:|:---:|---|
| **1. Configuración Centralizada** | 12% | ✅ 100% | Centralizado en [`RabbitMQConfig.java`](./smart-messaging/src/main/java/com/smart/messaging/config/RabbitMQConfig.java) y [`constants.js`](./api/lib/constants.js). Sin strings dispersos en lógica de negocio. |
| **2. Declaración de Beans (Queue, Exchange, Binding)** | 13% | ✅ 100% | Beans explícitos para `TopicExchange`, `DLX`, 7 colas con durabilidad + TTL + DLX, y bindings documentados. |
| **3. Separación de Lógica y Configuración** | 10% | ✅ 100% | Configuración aislada en paquete `config/`. Negocio desacoplado mediante `EventPublisher` y `RabbitResourceManager`. |
| **4. Consumidores `@RabbitListener` por Dominio** | 15% | ✅ 100% | Paquetes separados: `consumer.notification`, `consumer.document`, `consumer.reservation`, `consumer.trip`, `consumer.monitoring`, `consumer.dlq`. |
| **5. Manejo de ACK, NACK, Reintentos y DLQ** | 20% | ✅ 100% | `basicAck()` / `basicNack()` manuales en todos los consumidores, reintentos exponenciales en YAML y monitoreo DLQ. |
| **6. Microservicio Administrador REST** | 13% | ✅ 100% | [`RabbitMQAdminController.java`](./smart-messaging/src/main/java/com/smart/messaging/controller/RabbitMQAdminController.java) con endpoints `POST /queues`, `POST /exchanges`, `POST /bindings`, `GET /queues/{id}`, `DELETE /queues/{id}`, `POST /queues/{id}/purge`. |
| **7. Servicio Dedicado (`RabbitResourceManager`)** | 10% | ✅ 100% | Lógica de infraestructura encapsulada en [`RabbitResourceManager.java`](./smart-messaging/src/main/java/com/smart/messaging/service/RabbitResourceManager.java) utilizando `RabbitAdmin`. |
| **8. Validación de Parámetros de Entrada** | 7% | ✅ 100% | DTOs anotados con `@NotBlank`, `@Pattern` y validados con `@Valid` en controladores, retornando `400 Bad Request`. |

---

### 🧪 Catálogo de Pruebas de Demostración (Postman / cURL)

#### 1. Administración: Crear Cola Dinámicamente
* **POST** `http://localhost:8080/api/rabbitmq/queues`
* **Body:** `{"queueName": "cola_demostracion", "durable": true}` ➔ **201 Created**

#### 2. Validación: Error por Nombre Inválido
* **POST** `http://localhost:8080/api/rabbitmq/queues`
* **Body:** `{"queueName": ""}` ➔ **400 Bad Request** (*"El nombre de la cola no puede estar vacío"*)

#### 3. Flujo Síncrono (RPC): Verificación Atómica de Asiento
* **POST** `http://localhost:8080/api/reservations/confirmar`
* **Body:** `{"viajeId": "VJ-101", "asiento": "4", "pasajero": "Freddy Rivera"}` ➔ **200 OK** (Asiento par disponible, continúa al Pub/Sub)
* **Body:** `{"viajeId": "VJ-101", "asiento": "5", "pasajero": "Freddy Rivera"}` ➔ **400 Bad Request** (*"Asiento ocupado (verificado síncronamente por RPC)"*)

#### 4. Flujo Asíncrono: Confirmación de Reserva
* **POST** `http://localhost:8080/api/events/reserva`
* **Body:** `{"viajeId": "VJ-101", "asiento": "4", "pasajero": "Freddy Rivera"}`
* **Logs Docker:** Se activan simultáneamente `[EMAIL]`, `[PDF]` y `[AUDITORIA]` en paralelo.

#### 5. Flujo Asíncrono: Cancelación y Liberación de Asiento
* **POST** `http://localhost:8080/api/events/cancelacion`
* **Body:** `{"reservaCode": "SMART-966116", "viajeId": "VJ-101", "asiento": "21", "pasajero": "Freddy"}`
* **Logs Docker:** `[ASIENTO] 🔓 Liberando asiento de reserva cancelada...`

#### 6. Flujo Asíncrono: Programación de Viaje (Notificar Conductor)
* **POST** `http://localhost:8080/api/events/viaje`
* **Body:** `{"viajeId": "VJ-500", "ruta": "Santiago - Viña del Mar", "conductor": "Carlos González"}`
* **Logs Docker:** `[CONDUCTOR] 🚍 Nuevo viaje programado...`

#### 7. Monitoreo: Topic Exchange y Alerta Crítica Dual
* **POST** `http://localhost:8080/api/events/log`
* **Body:** `{"nivel": "error", "mensaje": "Fallo crítico en motor de pagos"}`
* **Logs Docker:** Imprime tanto en `[MONITOR] 📊` como en `🚨 [ALERTA CRÍTICA S.M.A.R.T]`.

---

### 🔑 Credenciales CloudAMQP (Broker en la Nube)

| Parámetro | Valor |
|---|---|
| **Host / Server** | `shark.rmq.cloudamqp.com` |
| **Virtual Host (vhost)** | `upzhvdpi` |
| **Usuario (Username)** | `upzhvdpi` |
| **Contraseña (Password)** | `uQeQBUACo1mXOIuYq2Rta87dczLjEkHa` |
| **AMQPS URL** | `amqps://upzhvdpi:uQeQBUACo1mXOIuYq2Rta87dczLjEkHa@shark.rmq.cloudamqp.com/upzhvdpi` |
| **Management UI** | `https://shark.rmq.cloudamqp.com/#/` |

---

## ⚡ Módulo de Streaming Apache Kafka, Resiliencia y Seguridad JWT (EP5) _(nuevo)_

En su versión **2.2.0**, **S.M.A.R.T.** evoluciona hacia una arquitectura orientada a eventos de grado empresarial integrando **Apache Kafka**, tolerancia a fallos avanzada (**Documento 3.3.3**), **idempotencia persistente en Supabase PostgreSQL**, trazabilidad distribuida (**Correlation ID + MDC**), validación **JWT** y procesamiento en tiempo real con **Kafka Streams**.

> 📖 **Documentación Técnica Complementaria:**
> - [KAFKA_DOCS.md](./KAFKA_DOCS.md) — Especificación de tópicos, API REST y CLI de Kafka
> - [INFORME_TECNICO_SMART.md](./INFORME_TECNICO_SMART.md) — Informe técnico integral y matriz de cumplimiento EP5
> - [DEFENSA_TECNICA.md](./DEFENSA_TECNICA.md) — Guion de preguntas, respuestas y demostración en vivo

---

### 🏛️ Arquitectura Consolidada (Frontend + Seguridad JWT + Kafka + RabbitMQ + Supabase)

```
┌──────────────────────────────────────────────────────────────────────┐
│                   ⚛️ React 19 + TypeScript (:5173)                   │
│   • Dashboard: Widget "🚀 Emitir Telemetría a Kafka"                 │
│   • eventService.ts: Inyecta Authorization: Bearer <JWT Supabase>   │
│   • vite.config.ts: Proxy /api ──► http://localhost:8080            │
└───────────────────────────┬──────────────────────────┬───────────────┘
                            │ /api/* + Bearer JWT      │ Supabase SDK + RLS
                            ▼                          ▼
┌─────────────────────────────────────────┐ ┌──────────────────────────┐
│   🐳 smart-messaging (Spring Boot :8080)│ │   ☁️ Supabase Cloud      │
│   • JwtAuthenticationFilter (OncePerReq)│ │   • GoTrue Auth (JWT)    │
│   • KafkaAdminController & EventCtrl    │ │   • PostgreSQL + RLS     │
│   • KafkaEventPublisher (CorrelationID) │ │   • processed_messages   │
│   • IdempotencyService (JDBC / PK)      │◄┼────────── (Idempotencia) │
└──────────────┬──────────────────┬───────┘ └──────────────────────────┘
               │                  │
      ┌────────▼────────┐  ┌──────▼────────────────────────────────────┐
      │  🐇 RabbitMQ    │  │       ⚡ Apache Kafka (Docker Compose)     │
      │  (:5672/:15672) │  │  • Zookeeper (:2181) & Broker (:9092)     │
      │  Cloud / Local  │  │  • Kafka-UI (:8085)                       │
      └─────────────────┘  │  • Tópicos: smart.viajes / reservas /     │
                           │    telemetria (+ .DLT para fallos)        │
                           └──────────────────────┬────────────────────┘
                                                  │
                           ┌──────────────────────▼────────────────────┐
                           │ 🌊 smart-kafka (Kafka Streams Lab)         │
                           │ origen-stream ─► filtro URGENTE/ALERTA    │
                           │               ─► destino-stream           │
                           └───────────────────────────────────────────┘
```

---

### 📊 Topología de Tópicos, Particiones y Consumer Groups

Configurada de forma declarativa en [`KafkaConfig.java`](./smart-messaging/src/main/java/com/smart/messaging/config/KafkaConfig.java) con concurrencia multi-hilo (`setConcurrency(3)`) para balanceo real de carga entre particiones:

| Tópico | Particiones | Replicación | Retención | Consumer Group | Propósito |
|---|:---:|:---:|:---:|---|---|
| `smart.viajes` | 3 | 1 | 7 días | `smart-viajes-group` | Programación, despacho y estados de viajes |
| `smart.reservas` | 3 | 1 | 7 días | `smart-reservas-group` | Emisión, confirmación y cancelación de pasajes |
| `smart.telemetria` | 5 | 1 | 24 horas | `smart-telemetria-group` | Streaming IoT de alta frecuencia (GPS, velocidad, alertas) |
| `smart.viajes.DLT` | 1 | 1 | Default | `smart-dlt-group` | Dead Letter Topic para mensajes fallidos de viajes |
| `smart.reservas.DLT` | 1 | 1 | Default | `smart-dlt-group` | Dead Letter Topic para eventos corruptos de reservas |
| `smart.telemetria.DLT` | 1 | 1 | Default | `smart-dlt-group` | Dead Letter Topic para anomalías en telemetría |

---

### 🛡️ Resiliencia, Seguridad y Estándares Implementados

1. **Idempotencia Persistente en Supabase PostgreSQL ([`IdempotencyService.java`](./smart-messaging/src/main/java/com/smart/messaging/service/IdempotencyService.java)):**
   * Registra cada evento consumido en la tabla `processed_messages` con clave primaria compuesta `(message_id, topic, consumer_group)`.
   * Si Kafka reenvía un mensaje duplicado (o tras un reinicio del microservicio), `esMensajeDuplicado()` detecta la colisión de clave primaria y descarta el duplicado sin reprocesar.
2. **Trazabilidad Distribuida (`Correlation ID` + MDC):**
   * [`KafkaEventPublisher.java`](./smart-messaging/src/main/java/com/smart/messaging/publisher/KafkaEventPublisher.java) inyecta un `correlationId` (UUID) en la cabecera del mensaje Kafka y en el contexto `MDC` de SLF4J, configurado en [`application.yml`](./smart-messaging/src/main/resources/application.yml) para correlacionar logs desde la publicación hasta el consumo o desvío a DLT.
3. **Validación en Consumo y Poison Pill Protection:**
   * `KafkaConfig` implementa `KafkaListenerConfigurer` registrando el `Validator` JSR-380 para validar `@Payload @Valid` en los consumidores (`ViajeKafkaConsumer`, `ReservaKafkaConsumer`, `TelemetriaKafkaConsumer`).
   * `ErrorHandlingDeserializer` en clave y valor protege el offset ante JSON malformados.
4. **Reintentos con Backoff y Dead Letter Topics (`.DLT`):**
   * `DefaultErrorHandler` con `FixedBackOff(1000L, 2L)` (2 reintentos cada 1 segundo) y `DeadLetterPublishingRecoverer` hacia `<topico>.DLT`, auditado por [`KafkaDltConsumer.java`](./smart-messaging/src/main/java/com/smart/messaging/consumer/kafka/KafkaDltConsumer.java).
5. **Seguridad JWT (`JwtAuthenticationFilter.java`) y Proxy Vite (`vite.config.ts`):**
   * [`eventService.ts`](./src/lib/eventService.ts) obtiene automáticamente el `access_token` de la sesión activa de Supabase y lo envía en `Authorization: Bearer <token>`.
   * [`JwtAuthenticationFilter.java`](./smart-messaging/src/main/java/com/smart/messaging/security/JwtAuthenticationFilter.java) valida estructura, expiración (`exp`) y extrae `sub`, `email` y `role` del token.
   * [`vite.config.ts`](./vite.config.ts) configura el proxy `/api` → `http://localhost:8080` para el desarrollo local sin fricciones de CORS.
6. **Widget de Telemetría IoT en Tiempo Real ([`Dashboard.tsx`](./src/pages/Dashboard.tsx)):**
   * El panel principal incluye la tarjeta **"Streaming IoT Apache Kafka — Flota en Ruta"** con el botón **`🚀 Emitir Telemetría a Kafka`**, que envía coordenadas GPS y velocidad aleatoria (70–115 km/h; alerta `EXCESO_VELOCIDAD` si supera 100 km/h) hacia `smart.telemetria`.
7. **Procesamiento de Streams ([`smart-kafka`](./smart-kafka)):**
   * Microservicio complementario de Kafka Streams ([`KafkaStreamsTopology.java`](./smart-kafka/src/main/java/com/duoc/kafka_streams_lab/config/KafkaStreamsTopology.java)) que consume `origen-stream`, filtra mensajes que contengan `URGENTE` o `ALERTA`, los transforma a mayúsculas con el prefijo `[PROCESADO EN TIEMPO REAL]` y los publica en `destino-stream`.

---

### 🚀 Cómo Usar y Probar el Módulo Kafka Paso a Paso

#### 1. Levantar los Contenedores Docker (Kafka + RabbitMQ)
```powershell
# Levantar Zookeeper (:2181), Kafka Broker (:9092) y Kafka-UI (:8085)
docker compose -f docker-compose.kafka.yml up -d

# (Opcional) Levantar RabbitMQ local (:5672 / UI :15672 - user: admin / pass: admin)
docker compose -f docker-compose.rabbitmq.yml up -d
```
* **Kafka-UI:** [http://localhost:8085](http://localhost:8085) (Clúster `smart-cluster`)
* **RabbitMQ Management (local):** [http://localhost:15672](http://localhost:15672) (`admin` / `admin`)

#### 2. Iniciar los Microservicios Backend (Java 17 / Spring Boot 3.1.5)
```powershell
# Terminal 1 — Microservicio principal (Kafka + RabbitMQ + Idempotencia + REST API)
cd smart-messaging
.\mvnw.cmd spring-boot:run
# (En Linux/macOS usar: ./mvnw spring-boot:run)

# Terminal 2 (Opcional) — Microservicio Kafka Streams Lab
cd smart-kafka
.\mvnw.cmd spring-boot:run
```

#### 3. Iniciar el Frontend React y Probar desde la UI
```bash
npm run dev
```
1. Abre [http://localhost:5173](http://localhost:5173) e inicia sesión en la plataforma.
2. En el **Dashboard**, haz clic en **`🚀 Emitir Telemetría a Kafka`**.
3. Vite redirigirá automáticamente la petición `/api/kafka/events/telemetria` hacia `localhost:8080` adjuntando tu token JWT.
4. Verifica el mensaje entrante en la consola de `smart-messaging` y en **Kafka-UI** (`http://localhost:8085`) dentro del tópico `smart.telemetria`.

#### 4. Scripts CLI de Administración Multiplataforma
Puedes administrar y probar tópicos directamente desde consola con los scripts en `scripts/`:

**En Windows (PowerShell):**
```powershell
.\scripts\manage-kafka.ps1 status
.\scripts\manage-kafka.ps1 list-topics
.\scripts\manage-kafka.ps1 consumer-groups
.\scripts\manage-kafka.ps1 create-topic smart.pruebas 3
.\scripts\manage-kafka.ps1 describe-topic smart.viajes
.\scripts\manage-kafka.ps1 produce-test smart.viajes '{"viajeId":"V-999","estado":"PRUEBA"}'
.\scripts\manage-kafka.ps1 consume-test smart.viajes
```

**En Linux / macOS / Git Bash:**
```bash
chmod +x scripts/manage-kafka.sh
./scripts/manage-kafka.sh status
./scripts/manage-kafka.sh list-topics
./scripts/manage-kafka.sh consumer-groups
```

#### 5. Catálogo de Endpoints REST Kafka & Pruebas en Vivo

**Administración de Tópicos y Consumer Groups (`/api/kafka`):**

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/kafka/topics` | Lista todos los tópicos activos del clúster |
| `POST` | `/api/kafka/topics` | Crea un tópico (`topicName`, `partitions`, `replicationFactor`, `retentionMs`, `cleanupPolicy`) |
| `GET` | `/api/kafka/topics/{topicName}` | Describe particiones y configuración del tópico |
| `DELETE` | `/api/kafka/topics/{topicName}` | Elimina un tópico |
| `GET` | `/api/kafka/consumer-groups` | Lista los Consumer Groups activos |
| `GET` | `/api/kafka/consumer-groups/{groupId}` | Muestra miembros y asignación de particiones |

**Publicación de Eventos, DLT e Idempotencia (`/api/kafka/events`):**

* **Publicar evento de viaje (`smart.viajes`):**
  ```powershell
  Invoke-RestMethod -Uri "http://localhost:8080/api/kafka/events/viaje" -Method POST -ContentType "application/json" -Body '{"viajeId":"VIAJE-101","busId":"BUS-01","origen":"Santiago","destino":"Valparaíso","estado":"PROGRAMADO"}'
  ```
* **Publicar evento de reserva (`smart.reservas`):**
  ```powershell
  Invoke-RestMethod -Uri "http://localhost:8080/api/kafka/events/reserva" -Method POST -ContentType "application/json" -Body '{"reservaId":"RES-101","viajeId":"VIAJE-101","pasajero":"Ana López","asiento":4,"estado":"CONFIRMADA"}'
  ```
* **Simular error y desvío automático a DLT (`smart.viajes.DLT`):**
  ```powershell
  Invoke-RestMethod -Uri "http://localhost:8080/api/kafka/events/simular-error" -Method POST
  ```
  > Envía un mensaje no conforme que ejecuta los reintentos configurados y luego es derivado a `smart.viajes.DLT`, capturado por `KafkaDltConsumer`.
* **Demostración en vivo de Idempotencia Persistente (`processed_messages`):**
  ```powershell
  Invoke-RestMethod -Uri "http://localhost:8080/api/kafka/events/publicar-duplicado" -Method POST
  ```
  > Publica 2 copias consecutivas con el mismo `eventoId` en `smart.viajes`: el primer mensaje se procesa y registra en Supabase Cloud PostgreSQL; el segundo es detectado como duplicado y descartado automáticamente.

---

## 💻 Stack Tecnológico

### Frontend
| Tecnología | Versión | Propósito |
|---|---|---|
| **React** | 19.2 | Librería de UI con componentes funcionales y Hooks |
| **TypeScript** | 6.0 | Tipado estático y seguridad en tiempo de compilación |
| **Vite** | 8.2 | Bundler ultrarrápido con HMR y proxy `/api` para desarrollo |
| **CSS Vanilla** | — | Sistema de diseño modular con variables CSS custom |
| **Jest / Vitest** | 30.5 / 5.0 | Pruebas unitarias y reportes de cobertura |

### Backend, Mensajería & Streaming
| Tecnología | Propósito |
|---|---|
| **Spring Boot 3.1.5 (Java 17)** | Microservicios `smart-messaging` y `smart-kafka` |
| **Apache Kafka & Kafka Streams** | Streaming de eventos, tópicos particionados, DLT y procesamiento en tiempo real |
| **RabbitMQ (CloudAMQP / Docker)** | Mensajería Pub/Sub con Topic Exchange, DLX/DLQ y RPC síncrono |
| **Supabase (PostgreSQL + Auth)** | Base de datos cloud, autenticación JWT (GoTrue), RLS y tabla de idempotencia |

### DevOps & Infraestructura
| Tecnología | Propósito |
|---|---|
| **Docker & Docker Compose** | Orquestación local de Zookeeper, Kafka, Kafka-UI y RabbitMQ |
| **Vercel** | Hosting estático + Serverless Functions + Auto-deploy |
| **GitHub** | Control de versiones y trigger de despliegue automático |
| **OxLint** | Linter rápido para análisis estático de código |
| **Node.js** | Scripts de migración de base de datos (`scripts/migrate.js`) |

---

## 🗄️ Base de Datos

### Esquema Relacional (PostgreSQL en Supabase)

La versión 2.0 extiende el esquema existente con dos nuevas tablas principales: `seats` y `reservations`.

```
┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│   profiles   │     │    drivers    │     │    buses     │
├──────────────┤     ├───────────────┤     ├──────────────┤
│ id (PK/FK)   │◄────│ user_id (FK)  │     │ id (PK)      │
│ full_name    │     │ name          │     │ plate        │
│ email        │     │ license_number│     │ brand        │
│ role         │     │ license_expiry│     │ model        │
│ avatar_url   │     │ phone         │     │ year         │
│ created_at   │     │ status        │     │ capacity     │
│ updated_at   │     │ created_at    │     │ status       │
└──────────────┘     └───────────────┘     │ created_at   │
                                           └──────┬───────┘
┌──────────────┐     ┌───────────────┐            │
│    routes    │     │    stops      │     ┌──────▼───────┐
├──────────────┤     ├───────────────┤     │    seats     │  ← NUEVO
│ id (PK)      │◄────│ route_id (FK) │     ├──────────────┤
│ name         │     │ name          │     │ id (PK)      │
│ origin       │     │ address       │     │ bus_id (FK)  │──► buses
│ destination  │     │ stop_order    │     │ seat_number  │
│ distance_km  │     │ created_at    │     │ status       │
│ duration_min │     └───────────────┘     └──────┬───────┘
│ status       │                                  │
│ created_at   │                                  │
└──────┬───────┘                                  │
       │                                          │
┌──────▼───────┐                        ┌─────────▼──────┐
│    trips     │                        │  reservations  │  ← NUEVO
├──────────────┤                        ├────────────────┤
│ id (PK)      │◄───────────────────────│ trip_id (FK)   │
│ route_id(FK) │──► routes              │ id (PK)        │
│ bus_id (FK)  │──► buses               │ passenger_id   │──► profiles
│ driver_id(FK)│──► drivers             │ seat_id (FK)   │──► seats
│ departure    │                        │ reservation_code│
│ arrival      │                        │ reservation_date│
│ price        │                        │ price          │
│ status       │                        │ status         │
│ created_at   │                        │ created_at     │
└──────────────┘                        └────────────────┘
```

### Nuevas tablas

**`seats`** — Asientos de cada bus:
```sql
id            UUID PRIMARY KEY
bus_id        UUID REFERENCES buses(id)
seat_number   INTEGER NOT NULL
status        TEXT DEFAULT 'available'
```

**`reservations`** — Reservas de pasajeros:
```sql
id                UUID PRIMARY KEY
passenger_id      UUID REFERENCES profiles(id)
trip_id           UUID REFERENCES trips(id)
seat_id           UUID REFERENCES seats(id)
reservation_code  TEXT UNIQUE NOT NULL
reservation_date  TIMESTAMPTZ DEFAULT NOW()
price             NUMERIC NOT NULL
status            TEXT DEFAULT 'pending'
```

**`payments`** (opcional):
```sql
id              UUID PRIMARY KEY
reservation_id  UUID REFERENCES reservations(id)
amount          NUMERIC NOT NULL
payment_method  TEXT
payment_status  TEXT
payment_date    TIMESTAMPTZ
```

### Automatizaciones de la DB:
- **Trigger `handle_new_user()`**: crea automáticamente un perfil en `profiles` al registrarse.
- **Trigger `update_updated_at()`**: actualiza el campo `updated_at` en cada modificación.
- **Función `generate_reservation_code()`**: genera el código único SMART-XXXXXX para cada reserva.
- **Datos semilla**: buses, conductores, rutas y viajes pre-cargados vía `scripts/migrate.js`.

---

## 📁 Estructura del Proyecto

```
SMART/
├── api/                          # Serverless Functions (Vercel + RabbitMQ)
│   ├── confirmar.js              # Endpoint de confirmación con eventos
│   ├── cancelar.js               # Endpoint de cancelación
│   ├── reserva.js                # Publicación de evento reserva
│   ├── viaje.js                  # Publicación de evento viaje
│   ├── log-error.js              # Ruteo dinámico de logs por severidad
│   ├── logger.js                 # Endpoint de logs centralizados
│   └── lib/
│       ├── constants.js          # Constantes de exchanges, colas y routing keys
│       └── rabbitmq.js           # Cliente AMQPS para Vercel
│
├── smart-messaging/              # Microservicio Spring Boot 3.1.5 (Java 17)
│   ├── src/main/java/com/smart/messaging/
│   │   ├── config/               # KafkaConfig.java (JSR-380, DLT, concurrency=3) & RabbitMQConfig.java
│   │   ├── consumer/
│   │   │   ├── kafka/            # ViajeKafkaConsumer, ReservaKafkaConsumer, TelemetriaKafkaConsumer, KafkaDltConsumer
│   │   │   ├── dlq/              # DLQConsumer (RabbitMQ)
│   │   │   ├── document/         # PDFConsumer
│   │   │   ├── monitoring/       # LogConsumer
│   │   │   ├── notification/     # EmailConsumer
│   │   │   ├── reservation/      # AsientoConsumer, AuditoriaConsumer
│   │   │   └── trip/             # ViajeEventConsumer
│   │   ├── controller/           # KafkaAdminController, KafkaEventController, RabbitMQAdminController, etc.
│   │   ├── dto/                  # DTOs tipados con validación JSR-380
│   │   ├── publisher/            # KafkaEventPublisher (Correlation ID + MDC) & EventPublisher
│   │   ├── rpc/                  # SeatCheckRpcClient & SeatCheckRpcServer
│   │   ├── security/             # JwtAuthenticationFilter (validación Bearer JWT Supabase)
│   │   └── service/              # IdempotencyService (Supabase JDBC), KafkaAdminService, RabbitResourceManager
│   └── src/main/resources/
│       └── application.yml       # Configuración Supabase JDBC, Kafka, RabbitMQ y patrón MDC
│
├── smart-kafka/                  # Microservicio Kafka Streams Lab
│   └── src/main/java/com/duoc/kafka_streams_lab/
│       ├── KafkaStreamsLabApplication.java
│       └── config/KafkaStreamsTopology.java  # Pipeline origen-stream -> destino-stream
│
├── scripts/                      # Scripts de automatización e infraestructura
│   ├── manage-kafka.ps1          # CLI administración Kafka (Windows PowerShell)
│   ├── manage-kafka.sh           # CLI administración Kafka (Linux / macOS / Git Bash)
│   └── migrate.js                # Migración de esquema DB + datos semilla
│
├── public/                       # Assets estáticos
│
├── src/
│   ├── main.tsx                  # Punto de entrada de la aplicación
│   ├── App.tsx                   # Router central, guards de autenticación y roles
│   ├── types.ts                  # Modelo de dominio TypeScript
│   │
│   ├── components/               # Componentes UI reutilizables
│   │   ├── Header.tsx            # Barra de navegación pública
│   │   ├── Sidebar.tsx           # Menú lateral del dashboard (filtrado por rol)
│   │   ├── CheckoutModal.tsx     # Modal de checkout de reserva
│   │   ├── OperationalGuideModal.tsx
│   │   ├── PassengerManifestModal.tsx
│   │   ├── SeatSelectionModal.tsx
│   │   ├── SeatSelector.tsx      # Selector visual de asientos
│   │   ├── VoucherModal.tsx      # Comprobante de reserva
│   │   └── Common.tsx            # Componentes compartidos
│   │
│   ├── context/                  # Proveedores de estado global
│   │   ├── AuthContext.tsx       # Autenticación, sesiones y perfil de usuario
│   │   └── NotificationContext.tsx # Sistema de modales estilizados
│   │
│   ├── lib/                      # Configuraciones y utilidades
│   │   ├── supabaseClient.ts     # Cliente Supabase inicializado
│   │   ├── eventService.ts       # Cliente HTTP con Bearer JWT hacia smart-messaging (Kafka + RabbitMQ)
│   │   └── vercelLogger.ts       # Helper para enviar logs a Vercel
│   │
│   ├── services/                 # Capa de acceso a datos (Service Layer)
│   │   ├── busService.ts         # CRUD de buses
│   │   ├── driverService.ts      # CRUD de conductores
│   │   ├── routeService.ts       # CRUD de rutas
│   │   ├── stopService.ts        # CRUD de paraderos
│   │   ├── tripService.ts        # CRUD de viajes (con JOINs)
│   │   ├── seatService.ts        # Gestión de asientos por bus/viaje
│   │   ├── reservationService.ts # Gestión de reservas de pasajeros
│   │   ├── profileService.ts     # Gestión de perfiles de usuario
│   │   └── __tests__/            # Pruebas unitarias de servicios (Vitest)
│   │
│   ├── pages/                    # Páginas principales
│   │   ├── Home.tsx              # Landing page pública
│   │   ├── About.tsx             # Información del sistema
│   │   ├── HowItWorks.tsx        # Flujo explicativo
│   │   ├── Login.tsx             # Autenticación y registro con roles
│   │   ├── Dashboard.tsx         # Panel principal (adaptativo por rol + widget telemetría Kafka)
│   │   ├── Profile.tsx           # Perfil del usuario actual
│   │   ├── __tests__/            # Pruebas unitarias de páginas (Vitest)
│   │   └── modules/              # Módulos del sistema (Buses, Drivers, Routes, Stops, Trips, etc.)
│   │
│   ├── test/                     # Configuración de entorno Vitest/jsdom
│   └── styles/                   # Sistema de diseño CSS (variables.css, style.css, dashboard.css)
│
├── docker-compose.kafka.yml      # Zookeeper + Kafka Broker + Kafka-UI (:8085)
├── docker-compose.rabbitmq.yml   # RabbitMQ Management (:5672 / :15672)
├── smart.test.js                 # Suite de pruebas unitarias Jest
├── jest.config.cjs               # Configuración Jest
├── vite.config.ts                # Configuración Vite + proxy /api -> localhost:8080 + Vitest
├── KAFKA_DOCS.md                 # Documentación detallada de Apache Kafka
├── RABBITMQ_DOCS.md              # Documentación detallada de RabbitMQ
├── INFORME_TECNICO_SMART.md      # Informe técnico integral y matriz EP5
├── DEFENSA_TECNICA.md            # Guion de defensa técnica
├── package.json                  # Dependencias y scripts
├── tsconfig.json                 # Configuración TypeScript
└── README.md                     # Este archivo
```

---

## 📋 Requisitos de Software

El sistema cuenta con un total de **35 requisitos de software** (20 Requisitos Funcionales y 15 Requisitos No Funcionales) estructurados para ser claros, verificables y fáciles de validar mediante casos de prueba.

### 20 Requisitos Funcionales

| ID | Requisito Funcional |
|---|---|
| **RF-01** | El sistema deberá permitir a los usuarios **iniciar sesión** mediante correo electrónico y contraseña. |
| **RF-02** | El sistema deberá permitir a los usuarios **cerrar sesión**. |
| **RF-03** | El sistema deberá identificar el **rol del usuario** y mostrar las funcionalidades correspondientes. |
| **RF-04** | El sistema deberá permitir al administrador **registrar, consultar, actualizar y eliminar usuarios**. |
| **RF-05** | El sistema deberá permitir **registrar buses** con sus datos principales, como patente, marca, modelo, año y capacidad. |
| **RF-06** | El sistema deberá permitir **consultar y modificar los datos de los buses** registrados. |
| **RF-07** | El sistema deberá permitir **registrar y administrar conductores**, incluyendo sus datos y licencia. |
| **RF-08** | El sistema deberá permitir **registrar y administrar rutas**, indicando origen, destino, distancia y duración estimada. |
| **RF-09** | El sistema deberá permitir **registrar y administrar paraderos** asociados a una ruta. |
| **RF-10** | El sistema deberá permitir **crear y programar viajes**, indicando ruta, bus, conductor, fecha y hora. |
| **RF-11** | El sistema deberá permitir establecer y modificar el **precio de cada viaje**. |
| **RF-12** | El sistema deberá permitir al pasajero **buscar viajes por origen, destino y fecha**. |
| **RF-13** | El sistema deberá mostrar al pasajero los **viajes disponibles** según los criterios de búsqueda. |
| **RF-14** | El sistema deberá mostrar la **disponibilidad de asientos** de cada viaje. |
| **RF-15** | El sistema deberá permitir al pasajero **seleccionar un asiento disponible**. |
| **RF-16** | El sistema deberá impedir que un pasajero **reserve un asiento que ya se encuentre ocupado**. |
| **RF-17** | El sistema deberá permitir al pasajero **registrar y confirmar una reserva** asociada a un viaje y asiento. |
| **RF-18** | El sistema deberá generar un **código o comprobante único de reserva**. |
| **RF-19** | El sistema deberá permitir al pasajero **consultar y cancelar sus reservas**, según las condiciones establecidas. |
| **RF-20** | El sistema deberá generar **consultas y reportes de viajes, reservas y ocupación de buses**. |

---

### 15 Requisitos No Funcionales

| ID | Requisito No Funcional |
|---|---|
| **RNF-01** | El sistema deberá proteger las credenciales de los usuarios mediante un mecanismo de **autenticación segura**. |
| **RNF-02** | El sistema deberá implementar **control de acceso basado en roles (RBAC)** para restringir funcionalidades según el usuario. |
| **RNF-03** | Las claves y credenciales privadas del sistema **no deberán exponerse en el código del frontend**. |
| **RNF-04** | El sistema deberá mantener la **integridad de los datos** almacenados en la base de datos. |
| **RNF-05** | El sistema deberá impedir inconsistencias que permitan que un mismo asiento sea reservado simultáneamente para un mismo viaje. |
| **RNF-06** | El sistema deberá validar los datos ingresados en los formularios antes de almacenarlos. |
| **RNF-07** | El sistema deberá mostrar **mensajes de error claros y comprensibles** cuando ocurra una operación inválida. |
| **RNF-08** | La interfaz deberá ser **responsive**, permitiendo utilizar el sistema desde computadores, tablets y teléfonos. |
| **RNF-09** | La interfaz deberá mantener una **navegación consistente** entre los diferentes módulos. |
| **RNF-10** | Las operaciones habituales del sistema deberán presentar un **tiempo de respuesta adecuado** para el usuario. |
| **RNF-11** | El código deberá estar organizado de manera **modular y mantenible**, permitiendo agregar funcionalidades sin modificar toda la aplicación. |
| **RNF-12** | El sistema deberá utilizar **variables de entorno** para gestionar las configuraciones y credenciales de conexión. |
| **RNF-13** | La aplicación deberá ser compatible con **navegadores web modernos**. |
| **RNF-14** | Las funcionalidades principales deberán poder ser verificadas mediante **casos de prueba**. |
| **RNF-15** | El sistema deberá utilizar mecanismos de control de versiones para mantener un **registro de los cambios realizados al software**. |

### Resumen de Cobertura del Proyecto

| Requisito Solicitado | Implementación en S.M.A.R.T. |
|---|---|
| **20 Requisitos Funcionales** | ✅ RF-01 a RF-20 completos y documentados |
| **15 Requisitos No Funcionales** | ✅ RNF-01 a RNF-15 completos y documentados |
| **Login / Autenticación** | ✅ RF-01, RF-02, RNF-01, RNF-03 |
| **Menú Principal según Rol** | ✅ RF-03, RNF-02 |
| **CRUDs Completos** | ✅ RF-04 (Usuarios), RF-05/06 (Buses), RF-07 (Conductores), RF-08 (Rutas), RF-09 (Paraderos) |
| **Proceso Principal** | ✅ Búsqueda (RF-12/13) → Asientos (RF-14/15/16) → Reserva (RF-17) → Comprobante (RF-18) |
| **Reporte / Consulta** | ✅ RF-20 (Consultas y reportes de viajes, reservas y ocupación de buses) |

---

## 🚀 Despliegue y CI/CD

```
Developer Push ──► GitHub (main) ──► Vercel Auto-Deploy ──► Producción
                                          │
                                          ├── Build: tsc + vite build
                                          ├── Serverless: api/logger.js
                                          └── URL: s-m-a-r-t-six.vercel.app
```

| Componente | Detalle |
|---|---|
| **Hosting** | Vercel (Plan Hobby) |
| **Deploy automático** | Cada `git push` a `main` dispara un build en Vercel |
| **Serverless Functions** | `api/logger.js` — endpoint para centralizar logs del cliente |
| **URL de producción** | [s-m-a-r-t-six.vercel.app](https://s-m-a-r-t-six.vercel.app) |
| **Base de datos** | Supabase PostgreSQL en la nube |

---

## 💻 Cómo Ejecutar Localmente

### Prerrequisitos
- **Node.js** v18 o superior
- **npm** v9 o superior
- **Git**
- **Docker Desktop** (para ejecutar Apache Kafka, Kafka-UI y RabbitMQ local)
- **Java JDK 17 o superior** (para ejecutar los microservicios `smart-messaging` y `smart-kafka` mediante Maven Wrapper `./mvnw`)

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/freddy192023/S.M.A.R.T.git
cd S.M.A.R.T

# 2. Instalar dependencias del frontend
npm install

# 3. Configurar variables de entorno
# Crear archivo .env.local con las credenciales de Supabase:
# VITE_SUPABASE_URL=tu_url_de_supabase
# VITE_SUPABASE_ANON_KEY=tu_anon_key

# 4. Ejecutar migraciones (opcional, para inicializar la DB)
node scripts/migrate.js

# 5. Levantar infraestructura de mensajería (opcional si solo usas el frontend)
docker compose -f docker-compose.kafka.yml up -d
docker compose -f docker-compose.rabbitmq.yml up -d

# 6. Iniciar microservicio Spring Boot (en otra terminal)
cd smart-messaging
./mvnw spring-boot:run   # En Windows PowerShell: .\mvnw.cmd spring-boot:run

# 7. Iniciar servidor de desarrollo Frontend (con proxy /api -> localhost:8080)
npm run dev

# 8. Abrir en el navegador
# Frontend: http://localhost:5173
# Kafka-UI: http://localhost:8085
# RabbitMQ Management: http://localhost:15672
```

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite con HMR y proxy `/api` hacia `localhost:8080` |
| `npm run build` | Compilación TypeScript (`tsc -b`) + build de producción Vite |
| `npm run preview` | Previsualización del build de producción |
| `npm run lint` | Análisis estático con OxLint |
| `npm test` | Ejecuta las pruebas unitarias con Jest (`smart.test.js`) |
| `npm run test:run` | Ejecuta las pruebas unitarias de React/servicios con Vitest |
| `npm run test:coverage` | Ejecuta Vitest generando reporte de cobertura v8 |
| `node scripts/migrate.js` | Ejecutar migraciones de base de datos |

---

## 🐇 Módulo de Mensajería RabbitMQ _(nuevo)_

S.M.A.R.T. incorpora un **módulo de mensajería asíncrona y síncrona** basado en **RabbitMQ + Spring Boot 3** que se integra de forma lateral al frontend React existente. Este módulo desacopla los post-procesos críticos del flujo principal de reservas.

### 🎯 ¿Por qué RabbitMQ?

Antes de este módulo, acciones como confirmar una reserva requerían esperar de forma secuencial: guardar en Supabase → generar comprobante → enviar email. Con RabbitMQ, el usuario recibe respuesta inmediata y los post-procesos ocurren en paralelo en background.

---

### 📦 Componentes del Módulo

| Componente | Tipo | Propósito |
|---|---|---|
| `EventPublisher` | 🟢 Asíncrono | Publica eventos al Topic Exchange sin bloquear al usuario |
| `ReservaEventConsumer` | 🟢 Asíncrono | Escucha `reserva.creada` → dispara email + PDF + auditoría |
| `LogConsumer` | 🟢 Asíncrono | Monitoreo de logs `INFO`, `WARNING`, `ERROR` en tiempo real |
| `ViajeEventConsumer` | 🟢 Asíncrono | Notifica al conductor cuando se programa un viaje |
| `SeatCheckRpcServer` | 🔵 Síncrono | Responde si un asiento está disponible u ocupado |
| `SeatCheckRpcClient` | 🔵 Síncrono | Envía petición y **espera** la respuesta antes de continuar |
| `EventController` | REST API | Punto de entrada HTTP para publicar eventos desde el frontend |
| `ReservationController` | REST API | Flujo completo: RPC síncrono + evento asíncrono combinados |

---

### 🏗️ Arquitectura de Mensajería

```
┌─────────────────────────────────────────────────────────────────┐
│                    ⚛️  React Frontend (:5173)                   │
│   eventService.ts → publicarReserva() / confirmarReservaRPC()   │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTP POST
┌──────────────────────▼──────────────────────────────────────────┐
│              🆕 smart-messaging (Spring Boot :8080)              │
│                                                                  │
│  EventController          ReservationController                  │
│       │                          │                              │
│  EventPublisher          SeatCheckRpcClient ←──→ SeatCheckRpcServer
│       │                    (bloquea)              (responde)    │
│       │                          │                              │
│  ┌────▼──────────────────────────▼────────────────────────┐    │
│  │           RabbitMQ Broker — Topic Exchange              │    │
│  │                                                          │    │
│  │  reserva.creada ──→ [reserva_creada_queue]              │    │
│  │  reserva.cancelada → [reserva_cancelada_queue]          │    │
│  │  viaje.programado ─→ [viaje_programado_queue]           │    │
│  │  log.*  ──────────→ [logs_queue]                        │    │
│  │  log.error ────────→ [errors_only_queue]                │    │
│  │  seat_check_rpc ──→ [seat_check_rpc_queue]              │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                  │
│  Consumidores:                                                   │
│  📧 Email  📄 PDF  📝 Auditoría  🔓 Libera Asiento  🚍 Conductor │
│  📊 Monitor General  🚨 Alerta Crítica                          │
└─────────────────────────────────────────────────────────────────┘
                       │
              ┌────────▼───────┐
              │  🗄️ Supabase   │
              │  PostgreSQL    │
              └────────────────┘
```

---

### 🟢 Mensajería Asíncrona (Pub/Sub)

Un solo evento `reserva.creada` desencadena **3 consumidores en paralelo** sin bloquear al usuario:

```
Usuario confirma reserva
        │
        ▼
  [SMART-ASYNC] ✅ Evento publicado → reserva.creada  ← retorna INMEDIATAMENTE
        │
        ├──▶ [EMAIL]     ✉ Enviando confirmación al pasajero
        ├──▶ [PDF]       📄 Generando comprobante de reserva
        └──▶ [AUDITORIA] 📝 Registrando en bitácora
```

**Routing Keys configuradas:**

| Routing Key | Cola Destino | Consumidor |
|---|---|---|
| `reserva.creada` | `reserva_creada_queue` | Email + PDF + Auditoría |
| `reserva.cancelada` | `reserva_cancelada_queue` | Liberación de asiento |
| `viaje.programado` | `viaje_programado_queue` | Notificación conductor |
| `log.*` | `logs_queue` | Monitor general (todos los niveles) |
| `log.error` | `errors_only_queue` | Alerta crítica (solo errores) |

---

### 🔵 Mensajería Síncrona — Patrón RPC

Antes de confirmar una reserva, el sistema **verifica síncronamente** si el asiento está disponible. El hilo queda bloqueado hasta recibir respuesta, previniendo condiciones de carrera:

```
Frontend solicita reserva asiento #4 en viaje V-001
        │
        ▼
[RPC-CLIENT] 📨 Enviando petición: V-001:4
        │  (el hilo ESPERA aquí)
        ▼
[RPC-SERVER] 🔍 Verificando disponibilidad en BD
[RPC-SERVER] 📤 Respondiendo: DISPONIBLE:V-001:4
        │
        ▼
[RPC-CLIENT] ✅ Respuesta recibida → continúa
        │
        ▼
[SMART-ASYNC] Publica reserva.creada (asíncrono)
```

> **Si el asiento está ocupado** → responde `OCUPADO:V-001:4` → el endpoint retorna HTTP 400 sin publicar ningún evento.

---

### 🌐 Endpoints REST del Módulo

| Método | Endpoint | Tipo | Descripción |
|---|---|---|---|
| `POST` | `/api/events/reserva` | 🟢 Asíncrono | Publica evento `reserva.creada` |
| `POST` | `/api/events/cancelacion` | 🟢 Asíncrono | Publica evento `reserva.cancelada` |
| `POST` | `/api/events/viaje` | 🟢 Asíncrono | Publica evento `viaje.programado` |
| `POST` | `/api/events/log` | 🟢 Asíncrono | Publica log (`info`/`warning`/`error`) |
| `POST` | `/api/reservations/confirmar` | 🔵+🟢 Combinado | RPC verifica + evento asíncrono |

---

### 🧪 Pruebas del Módulo

**Test 1 — Asíncrono puro (3 consumidores simultáneos):**
```bash
curl -X POST http://localhost:8080/api/events/reserva \
  -H "Content-Type: application/json" \
  -d '{"viajeId":"V-001","asiento":"4","pasajero":"Ana López"}'
# Retorna inmediatamente → consumidores trabajan en background
```

**Test 2 — RPC Síncrono + Asíncrono (asiento disponible):**
```bash
curl -X POST http://localhost:8080/api/reservations/confirmar \
  -H "Content-Type: application/json" \
  -d '{"viajeId":"V-001","asiento":"4","pasajero":"Ana"}'
# → Verifica síncronamente → confirma → dispara eventos asíncronos
```

**Test 3 — RPC rechaza asiento ocupado:**
```bash
curl -X POST http://localhost:8080/api/reservations/confirmar \
  -H "Content-Type: application/json" \
  -d '{"viajeId":"V-001","asiento":"5","pasajero":"Ana"}'
# → HTTP 400: ❌ Asiento ya ocupado (verificado síncronamente por RPC)
```

**Test 4 — Sistema de logs (dos consumidores simultáneos):**
```bash
curl -X POST http://localhost:8080/api/events/log \
  -H "Content-Type: application/json" \
  -d '{"nivel":"error","mensaje":"No se pudo conectar a Supabase"}'
# → [MONITOR GENERAL] + [🚨 ALERTA CRÍTICA] reaccionan al mismo mensaje
```

---

### 🚀 Arrancar el Módulo de Mensajería

```bash
# Terminal 1 — Levantar RabbitMQ local (opcional si usas CloudAMQP) desde la raíz
docker compose -f docker-compose.rabbitmq.yml up -d
# Panel admin → http://localhost:15672 (admin/admin)

# Terminal 2 — Arrancar Spring Boot
cd smart-messaging
./mvnw spring-boot:run   # En Windows PowerShell: .\mvnw.cmd spring-boot:run
# API REST → http://localhost:8080

# Terminal 3 — Frontend React (con proxy /api -> localhost:8080)
npm run dev
# UI → http://localhost:5173
```

---

### 📊 Comparativa de Patrones

| Aspecto | 🟢 Asíncrono (Pub/Sub) | 🔵 Síncrono (RPC) |
|---|---|---|
| **Bloquea el hilo** | ❌ No | ✅ Sí, hasta respuesta |
| **Caso de uso** | Email, PDF, logs, auditoría | Verificar asiento antes de reservar |
| **Tolerancia a fallos** | Alta (cola persiste si consumidor cae) | Limitada (timeout si server no responde) |
| **Escalabilidad** | Excelente (N consumidores en paralelo) | Moderada (depende de latencia de red) |
| **En S.M.A.R.T.** | Post-procesos de reserva/cancelación | Validación crítica de disponibilidad |

> 💡 **Diseño resiliente:** Si el módulo `smart-messaging` no está activo, el frontend detecta el error silenciosamente y la reserva igual se guarda en Supabase. RabbitMQ añade capacidades, pero su ausencia no interrumpe el flujo principal.

---

## 🗺️ Hoja de Ruta — Roadmap

### 📌 v2.0.0 — Sistema de Reservas (En desarrollo)
- [ ] **Tabla `seats`** con distribución de asientos por bus
- [ ] **Tabla `reservations`** con código único y estados
- [ ] **Selector visual de asientos** con disponibilidad en tiempo real
- [ ] **Flujo de búsqueda y reserva** completo para el pasajero
- [ ] **Pago simulado** con confirmación automática
- [ ] **Comprobante de reserva** visualizable e imprimible
- [ ] **Módulo "Mis Reservas"** para el pasajero
- [ ] **Vista de pasajeros por viaje** para el conductor
- [ ] **Reportes ampliados** con ocupación y reservas

### 📌 v2.1.0 — Módulo de Mensajería (Implementado ✅)
- [x] **RabbitMQ** con Topic Exchange y 5 colas de eventos
- [x] **Mensajería asíncrona** (Pub/Sub): email, PDF, auditoría, logs
- [x] **Mensajería síncrona** (RPC): verificación de asiento antes de reservar
- [x] **Flujo combinado**: RPC síncrono → evento asíncrono en la misma transacción
- [x] **Sistema de logs** con niveles `INFO`, `WARNING`, `ERROR` y doble consumidor
- [x] **Integración con frontend React** via `eventService.ts`
- [x] **Diseño resiliente**: el módulo es opcional, sin romper flujo principal

### 📌 v2.2.0 — Streaming Apache Kafka, Resiliencia Doc 3.3.3 y Seguridad JWT (Implementado ✅)
- [x] **Apache Kafka en Docker Compose** (`Zookeeper`, `Kafka Broker`, `Kafka-UI :8085`)
- [x] **3 Tópicos de dominio + 3 `.DLT`**: `smart.viajes`, `smart.reservas`, `smart.telemetria` con particionamiento y retención diferenciada
- [x] **Tolerancia a fallos Doc 3.3.3**: validación JSR-380 (`@Payload @Valid`), `ErrorHandlingDeserializer`, `DefaultErrorHandler` con backoff, `DeadLetterPublishingRecoverer` y `KafkaDltConsumer`
- [x] **Idempotencia persistente en Supabase PostgreSQL**: tabla `processed_messages` con PK compuesta `(message_id, topic, consumer_group)` y endpoint de demo `/api/kafka/events/publicar-duplicado`
- [x] **Trazabilidad distribuida**: `Correlation ID` en headers Kafka + MDC logging
- [x] **Seguridad JWT + Proxy Vite**: `JwtAuthenticationFilter` + inyección automática de Bearer token en `eventService.ts` + proxy `/api` en `vite.config.ts`
- [x] **Widget IoT en Dashboard**: emisión en vivo de telemetría a `smart.telemetria`
- [x] **Kafka Streams Lab (`smart-kafka`)** y scripts CLI multiplataforma (`manage-kafka.ps1` / `manage-kafka.sh`)

### 📌 v2.3.0 — Calidad de Software y Testing
- [x] **Pruebas unitarias** configuradas con Jest (`smart.test.js`) y Vitest (`test:run`, `test:coverage`)
- [ ] **Pruebas de integración** ampliadas para flujos de autenticación y reservas
- [ ] **Pruebas E2E** con Playwright para el flujo completo de reserva
- [ ] **Pipeline CI/CD** con GitHub Actions (lint + test + build en cada PR)

### 📌 v3.0.0 — Plataforma Completa
- [ ] **Pasarela de pago real** (Stripe, Mercado Pago o similar)
- [ ] **Notificaciones reales por correo** vía consumidor RabbitMQ (SendGrid/Mailgun)
- [x] **Row Level Security (RLS)** y seguridad JWT integradas con Supabase
- [ ] **Exportación de reportes** a PDF y Excel
- [ ] **Aplicación móvil** (React Native) para conductores y pasajeros

---

## ℹ️ Información del Proyecto

| Campo | Detalle |
|---|---|
| **Plataforma** | Sistema Web para Gestión de Transporte Privado |
| **Versión** | 2.2.0 |
| **Arquitectura** | SPA React 19 + Supabase (BaaS/PostgreSQL) + Microservicios Spring Boot (`smart-messaging` / `smart-kafka`) + Apache Kafka & RabbitMQ |
| **Tipo de despliegue** | CI/CD Automático en Vercel (frontend) + Docker Compose (Kafka, Kafka-UI, RabbitMQ) |
| **Metodología** | Desarrollo Ágil e Incremental |

### Capacidades del sistema:
- ✅ Desarrollo web moderno con React + TypeScript
- ✅ Arquitectura de software basada en componentes y capa de servicios
- ✅ Integración con servicios cloud (Supabase, Vercel, CloudAMQP)
- ✅ Control de versiones con Git y GitHub
- ✅ Despliegue continuo automatizado (CI/CD)
- ✅ Diseño de base de datos relacional PostgreSQL
- ✅ Control de acceso basado en roles (RBAC) y autenticación Bearer JWT
- ✅ Modelado de procesos de negocio (reserva de viajes)
- ✅ Diseño UX/UI con sistema de diseño moderno
- ✅ **Mensajería asíncrona** (Pub/Sub) con RabbitMQ — email, PDF, auditoría, logs
- ✅ **Mensajería síncrona** (RPC) con RabbitMQ — verificación de asientos en tiempo real
- ✅ **Streaming distribuido con Apache Kafka & Kafka Streams** — viajes, reservas, telemetría IoT, DLT, Correlation ID e idempotencia persistente en PostgreSQL
- ✅ **Arquitectura desacoplada** — post-procesos independientes del flujo principal

---

## 📦 Historial de Versiones

### v2.2.0
- ✅ **Integración completa de Apache Kafka (EP5 / Doc 3.3.3)** con `docker-compose.kafka.yml` (`Zookeeper`, `Kafka`, `Kafka-UI :8085`) y `docker-compose.rabbitmq.yml`
- ✅ **Tópicos particionados y DLT**: `smart.viajes` (3 part), `smart.reservas` (3 part), `smart.telemetria` (5 part) + tópicos `.DLT`, concurrencia de 3 hilos y `KafkaDltConsumer`
- ✅ **Idempotencia persistente en Supabase Cloud PostgreSQL**: tabla `processed_messages` con PK compuesta `(message_id, topic, consumer_group)` y endpoint `/api/kafka/events/publicar-duplicado`
- ✅ **Trazabilidad y validación**: `Correlation ID` (UUID) en cabeceras + MDC logging, validación `@Payload @Valid` (JSR-380) y `ErrorHandlingDeserializer`
- ✅ **Seguridad JWT y proxy Vite**: `JwtAuthenticationFilter` validando tokens de Supabase, inyección Bearer en `eventService.ts`, proxy `/api` → `http://localhost:8080` en `vite.config.ts` y widget de telemetría IoT en `Dashboard.tsx`
- ✅ **Kafka Streams (`smart-kafka`)**, API REST Admin (`/api/kafka/topics`, `/consumer-groups`), scripts CLI (`manage-kafka.ps1`, `manage-kafka.sh`) y documentación técnica (`KAFKA_DOCS.md`, `INFORME_TECNICO_SMART.md`, `DEFENSA_TECNICA.md`)

### v2.1.0
- ✅ **Módulo de Mensajería RabbitMQ** (Spring Boot 3 + Docker)
- ✅ Topic Exchange con 5 colas: `reserva_creada`, `reserva_cancelada`, `viaje_programado`, `logs`, `errors`
- ✅ Patrón Pub/Sub asíncrono: 3 consumidores paralelos por evento de reserva (email, PDF, auditoría)
- ✅ Patrón RPC síncrono: verificación de asiento antes de confirmar reserva
- ✅ Sistema de logs con niveles INFO/WARNING/ERROR y doble consumidor
- ✅ Integración TypeScript (`eventService.ts`) con el frontend React sin romper funcionalidad existente
- ✅ Diseño resiliente: el módulo es opcional, el flujo principal no depende de él

### v2.0.0 (En desarrollo)
- 🔄 Nuevo modelo de negocio: transporte privado de pasajeros con reserva de asientos
- 🔄 Nuevas tablas: `seats` y `reservations`
- 🔄 Módulo de búsqueda de viajes para el pasajero
- 🔄 Selector visual de asientos con disponibilidad en tiempo real
- 🔄 Flujo completo de reserva: búsqueda → asiento → pago simulado → comprobante
- 🔄 Reportes ampliados con ocupación y estadísticas de reservas

### v1.1.0
- ✅ Registro de cuentas con selección de rol y campos dinámicos para conductor
- ✅ Control de acceso por rol en Dashboard, Sidebar y guards de navegación
- ✅ Migración completa de alertas nativas a modales estilizados (NotificationContext)
- ✅ Serverless Function para logs centralizados en Vercel

### v1.0.0
- ✅ Integración completa con Supabase (Auth + PostgreSQL)
- ✅ Capa de servicios para todas las tablas (busService, driverService, etc.)
- ✅ Migración de datos mock a datos reales de la base de datos
- ✅ Script de migraciones con triggers, funciones y datos semilla
- ✅ Dashboard con métricas en tiempo real
- ✅ Reportes de utilización de flota

### v0.1.0
- ✅ Estructura base del proyecto con React + TypeScript + Vite
- ✅ Portal público con landing page y sección de rutas
- ✅ Panel administrativo con todos los módulos de UI
- ✅ Sistema de diseño Cyberpunk/Glassmorphism

---

<div align="center">

**S.M.A.R.T** — Smart Mobility & Administration Resource Technology

Desarrollado con 💚 por el equipo de S.M.A.R.T · 2026

</div>
