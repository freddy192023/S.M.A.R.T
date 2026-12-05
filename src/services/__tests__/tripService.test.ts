import { describe, it, expect, vi, beforeEach } from 'vitest';
import { tripService } from '../tripService';

vi.mock('../../lib/supabaseClient', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

vi.mock('../routeService', () => ({
  routeService: {
    getAll: vi.fn(),
  },
}));

vi.mock('../busService', () => ({
  busService: {
    getAll: vi.fn(),
  },
}));

vi.mock('../driverService', () => ({
  driverService: {
    getAll: vi.fn(),
  },
}));

vi.mock('../../lib/eventService', () => ({
  publicarViajeProgramado: vi.fn().mockResolvedValue(undefined),
}));

import { supabase } from '../../lib/supabaseClient';
import { routeService } from '../routeService';
import { busService } from '../busService';
import { driverService } from '../driverService';
import { publicarViajeProgramado } from '../../lib/eventService';

const createMockBuilder = (data: any = null, error: any = null) => {
  const builder: any = {
    select: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data, error }),
    then: (onfulfilled?: any) => Promise.resolve({ data, error }).then(onfulfilled),
  };
  return builder;
};

describe('tripService — CRUD y Búsqueda de Viajes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    tripService.clearCache();
    localStorage.clear();
  });

  it('getAllWithDetails debe mapear viajes de Supabase, generar complementarios y usar caché', async () => {
    const mockDbTrips = [
      {
        id: 'trip-1',
        departure_time: '2026-12-10T08:00:00Z',
        price: 15000,
        status: 'programado',
        route_id: 'route-1',
        routes: { id: 'route-1', name: 'Santiago - Valparaíso', origin: 'Santiago', destination: 'Valparaíso' },
        buses: { id: 'bus-1', plate: 'ABCD-12', model: 'Sprinter', capacity: 40 },
        drivers: { id: 'drv-1', full_name: 'Carlos González' },
      },
    ];

    (supabase.from as any).mockImplementation((table: string) => {
      if (table === 'trips') return createMockBuilder(mockDbTrips, null);
      if (table === 'reservations') return createMockBuilder([{ trip_id: 'trip-1', seat_number: 4, status: 'confirmed' }], null);
      return createMockBuilder([], null);
    });

    (routeService.getAll as any).mockResolvedValue([
      { id: 'route-1', name: 'Santiago - Valparaíso', origin: 'Santiago', destination: 'Valparaíso', distance_km: 120, status: 'activa' },
    ]);
    (busService.getAll as any).mockResolvedValue([
      { id: 'bus-1', plate: 'ABCD-12', model: 'Sprinter', capacity: 40, status: 'disponible' },
    ]);
    (driverService.getAll as any).mockResolvedValue([
      { id: 'drv-1', full_name: 'Carlos González', status: 'activo' },
    ]);

    const trips = await tripService.getAllWithDetails(true);
    expect(trips.length).toBeGreaterThanOrEqual(1);
    expect(trips[0].id).toBe('trip-1');
    expect(trips[0].available_seats).toBe(39);
    expect(trips[0].status).toBe('Programado');

    // Segunda llamada sin forceRefresh debe usar caché sin volver a consultar Supabase
    const callsBefore = (supabase.from as any).mock.calls.length;
    const cachedTrips = await tripService.getAllWithDetails();
    expect(cachedTrips).toEqual(trips);
    expect((supabase.from as any).mock.calls.length).toBe(callsBefore);
  });

  it('getAvailableForBooking debe filtrar por origen, destino y fecha excluyendo finalizados', async () => {
    const mockDbTrips = [
      {
        id: 'trip-1',
        departure_time: '2026-12-10T08:00:00',
        price: 12000,
        status: 'programado',
        route_id: 'r1',
        routes: { id: 'r1', name: 'Santiago - Valpo', origin: 'Santiago', destination: 'Valparaíso' },
        buses: { plate: 'B1', capacity: 40 },
        drivers: { full_name: 'Chofer 1' },
      },
      {
        id: 'trip-2',
        departure_time: '2026-12-10T10:00:00',
        price: 12000,
        status: 'finalizado',
        route_id: 'r1',
        routes: { id: 'r1', name: 'Santiago - Valpo', origin: 'Santiago', destination: 'Valparaíso' },
        buses: { plate: 'B2', capacity: 40 },
        drivers: { full_name: 'Chofer 2' },
      },
    ];

    (supabase.from as any).mockImplementation((table: string) => {
      if (table === 'trips') return createMockBuilder(mockDbTrips, null);
      return createMockBuilder([], null);
    });
    (routeService.getAll as any).mockResolvedValue([]);
    (busService.getAll as any).mockResolvedValue([]);
    (driverService.getAll as any).mockResolvedValue([]);

    const filtered = await tripService.getAvailableForBooking('santiago', 'valparaíso', '2026-12-10');
    expect(filtered).toHaveLength(1);
    expect(filtered[0].id).toBe('trip-1');
  });

  it('getById debe encontrar un viaje existente o retornar null', async () => {
    (supabase.from as any).mockReturnValue(createMockBuilder([], null));
    (routeService.getAll as any).mockResolvedValue([
      { id: 'r1', name: 'Norte - Sur', origin: 'Norte', destination: 'Sur', status: 'activa' },
    ]);
    (busService.getAll as any).mockResolvedValue([]);
    (driverService.getAll as any).mockResolvedValue([]);

    const found = await tripService.getById('gen-trip-r1-0');
    expect(found).not.toBeNull();
    expect(found?.origin).toBe('Norte');

    const missing = await tripService.getById('inexistente');
    expect(missing).toBeNull();
  });

  it('create debe registrar un viaje en Supabase, normalizar precio y publicar evento en RabbitMQ', async () => {
    const createdDb = { id: 'trip-99', route_id: 'r1', price: 10500, status: 'programado' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(createdDb, null));

    const result = await tripService.create({
      route_id: 'r1',
      bus_id: 'b1',
      driver_id: 'd1',
      route: 'Santiago - Viña',
      conductor: 'Ana Pérez',
      price: 35, // valor legacy convertido a 35 * 300 = 10500
      status: 'Programado',
    });

    expect(result).toEqual(createdDb);
    expect(publicarViajeProgramado).toHaveBeenCalledWith(
      expect.objectContaining({
        viajeId: 'trip-99',
        ruta: 'Santiago - Viña',
        conductor: 'Ana Pérez',
      })
    );
  });

  it('create debe usar fallback local si Supabase falla al insertar', async () => {
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, { message: 'Insert failed' }));

    const result = await tripService.create({ route_id: 'r1', price: 15000 });

    expect(result.id).toMatch(/^gen-trip-/);
    expect(result.price).toBe(15000);
  });

  it('updateStatus debe actualizar el estado del viaje en Supabase', async () => {
    const updated = { id: 'trip-1', status: 'en_curso' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(updated, null));

    const result = await tripService.updateStatus('trip-1', 'en_curso');

    expect(result.status).toBe('en_curso');
  });
});
