import { describe, it, expect, vi, beforeEach } from 'vitest';
import { busService } from '../busService';

vi.mock('../../lib/supabaseClient', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

vi.mock('../../lib/eventService', () => ({
  publicarLog: vi.fn().mockResolvedValue(undefined),
}));

import { supabase } from '../../lib/supabaseClient';
import { publicarLog } from '../../lib/eventService';

const createMockBuilder = (data: any = null, error: any = null) => {
  const builder: any = {
    select: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({ data, error }),
    then: (onfulfilled?: any) => Promise.resolve({ data, error }).then(onfulfilled),
  };
  return builder;
};

describe('busService — CRUD de Buses', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getAll debe retornar la lista de buses ordenada desde Supabase', async () => {
    const mockBuses = [
      { id: 'bus-1', plate: 'ABCD-12', brand: 'Mercedes-Benz', model: 'Sprinter', capacity: 40, status: 'disponible' },
      { id: 'bus-2', plate: 'WXYZ-99', brand: 'Volvo', model: 'B8RLE', capacity: 44, status: 'en_mantenimiento' },
    ];
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(mockBuses, null));

    const result = await busService.getAll();

    expect(supabase.from).toHaveBeenCalledWith('buses');
    expect(result).toHaveLength(2);
    expect(result[0].plate).toBe('ABCD-12');
  });

  it('getAll debe lanzar error si Supabase falla', async () => {
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, { message: 'DB Error' }));

    await expect(busService.getAll()).rejects.toEqual({ message: 'DB Error' });
  });

  it('getById debe retornar un bus específico por su ID', async () => {
    const mockBus = { id: 'bus-1', plate: 'ABCD-12', model: 'Sprinter' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(mockBus, null));

    const result = await busService.getById('bus-1');

    expect(result).toEqual(mockBus);
  });

  it('create debe insertar el bus y publicar evento de auditoría en RabbitMQ', async () => {
    const newBus = { plate: 'EFGH-34', brand: 'Volvo', model: '9800', year: 2025, capacity: 42, status: 'disponible' };
    const createdBus = { id: 'bus-3', ...newBus };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(createdBus, null));

    const result = await busService.create(newBus);

    expect(result).toEqual(createdBus);
    expect(publicarLog).toHaveBeenCalledWith(
      'info',
      expect.stringContaining('EFGH-34')
    );
  });

  it('create debe usar fallback local si Supabase retorna error al insertar', async () => {
    const newBus = { plate: 'FALL-01', model: 'Sprinter', capacity: 40 };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, { message: 'Insert failed' }));

    const result = await busService.create(newBus);

    expect(result.id).toMatch(/^gen-bus-/);
    expect(result.plate).toBe('FALL-01');
  });

  it('update debe actualizar el bus y retornar los datos actualizados', async () => {
    const updatedBus = { id: 'bus-1', plate: 'ABCD-12', status: 'en_mantenimiento' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(updatedBus, null));

    const result = await busService.update('bus-1', { status: 'en_mantenimiento' });

    expect(result.status).toBe('en_mantenimiento');
  });

  it('delete debe eliminar el bus y retornar true', async () => {
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, null));

    const result = await busService.delete('bus-1');

    expect(result).toBe(true);
  });

  it('getAvailable debe filtrar buses con estado disponible', async () => {
    const available = [{ id: 'bus-1', plate: 'ABCD-12', status: 'disponible' }];
    const builder = createMockBuilder(available, null);
    (supabase.from as any).mockReturnValueOnce(builder);

    const result = await busService.getAvailable();

    expect(builder.eq).toHaveBeenCalledWith('status', 'disponible');
    expect(result).toEqual(available);
  });
});
