import { describe, it, expect, vi, beforeEach } from 'vitest';
import { routeService } from '../routeService';

vi.mock('../../lib/supabaseClient', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

import { supabase } from '../../lib/supabaseClient';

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

describe('routeService — CRUD de Rutas', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getAll debe retornar todas las rutas ordenadas por creación', async () => {
    const mockRoutes = [
      { id: 'r-1', name: 'Santiago - Valparaíso', origin: 'Santiago', destination: 'Valparaíso', status: 'activa' },
      { id: 'r-2', name: 'Santiago - Viña', origin: 'Santiago', destination: 'Viña del Mar', status: 'inactiva' },
    ];
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(mockRoutes, null));

    const result = await routeService.getAll();

    expect(supabase.from).toHaveBeenCalledWith('routes');
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Santiago - Valparaíso');
  });

  it('getAll debe propagar error cuando falla la consulta', async () => {
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, { message: 'Query error' }));

    await expect(routeService.getAll()).rejects.toEqual({ message: 'Query error' });
  });

  it('getActive debe consultar únicamente rutas con status activa', async () => {
    const activeRoutes = [{ id: 'r-1', name: 'Santiago - Valparaíso', status: 'activa' }];
    const builder = createMockBuilder(activeRoutes, null);
    (supabase.from as any).mockReturnValueOnce(builder);

    const result = await routeService.getActive();

    expect(builder.eq).toHaveBeenCalledWith('status', 'activa');
    expect(result).toEqual(activeRoutes);
  });

  it('create debe crear la ruta en Supabase', async () => {
    const payload = { name: 'Lima - Huancayo', origin: 'Lima', destination: 'Huancayo', distance_km: 300 };
    const created = { id: 'r-10', ...payload };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(created, null));

    const result = await routeService.create(payload);

    expect(result).toEqual(created);
  });

  it('create debe usar fallback local si Supabase falla', async () => {
    const payload = { name: 'Ruta Local', origin: 'A', destination: 'B' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, { message: 'Insert error' }));

    const result = await routeService.create(payload);

    expect(result.id).toMatch(/^gen-route-/);
    expect(result.name).toBe('Ruta Local');
  });

  it('update debe modificar la ruta existente', async () => {
    const updated = { id: 'r-1', name: 'Santiago - Algarrobo', status: 'activa' };
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(updated, null));

    const result = await routeService.update('r-1', { name: 'Santiago - Algarrobo' });

    expect(result.name).toBe('Santiago - Algarrobo');
  });

  it('delete debe eliminar la ruta y retornar true', async () => {
    (supabase.from as any).mockReturnValueOnce(createMockBuilder(null, null));

    const result = await routeService.delete('r-1');

    expect(result).toBe(true);
  });
});
