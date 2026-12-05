import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Buses } from '../Buses';
import { NotificationProvider } from '../../../context/NotificationContext';

vi.mock('../../../services/busService', () => ({
  busService: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
}));

import { busService } from '../../../services/busService';

describe('Buses — Renderizado y Operaciones CRUD de Flota', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderBuses = () =>
    render(
      <NotificationProvider>
        <Buses />
      </NotificationProvider>
    );

  it('debe renderizar la tabla con los buses obtenidos desde busService', async () => {
    (busService.getAll as any).mockResolvedValueOnce([
      {
        id: 'bus-1',
        plate: 'ABCD-12',
        brand: 'Mercedes-Benz',
        model: 'Sprinter',
        year: 2025,
        capacity: 40,
        status: 'disponible',
      },
    ]);

    renderBuses();

    expect(screen.getByText(/cargando flota de buses/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('ABCD-12')).toBeInTheDocument();
      expect(screen.getByText('Mercedes-Benz')).toBeInTheDocument();
      expect(screen.getByText('40 pasajeros')).toBeInTheDocument();
      expect(screen.getByText('Activo')).toBeInTheDocument();
    });
  });

  it('debe abrir el modal y registrar un nuevo bus normalizando su patente a mayúsculas', async () => {
    (busService.getAll as any).mockResolvedValueOnce([]);
    (busService.create as any).mockResolvedValueOnce({
      id: 'bus-nuevo',
      plate: 'XYZ-789',
      brand: 'Mercedes-Benz',
      model: 'Sprinter',
      year: 2026,
      capacity: 40,
      status: 'disponible',
    });

    renderBuses();
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText(/no hay buses registrados/i)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /\+ agregar bus a la flota/i }));

    const plateInput = screen.getByPlaceholderText(/ej: abcd-12/i);
    await user.type(plateInput, 'xyz-789');

    await user.click(screen.getByRole('button', { name: /registrar bus/i }));

    await waitFor(() => {
      expect(busService.create).toHaveBeenCalledWith(
        expect.objectContaining({
          plate: 'XYZ-789',
          capacity: 40,
          status: 'disponible',
        })
      );
      expect(screen.getByText('XYZ-789')).toBeInTheDocument();
    });
  });

  it('debe cambiar el estado del bus entre Activo y En Mantención', async () => {
    (busService.getAll as any).mockResolvedValueOnce([
      {
        id: 'bus-1',
        plate: 'TEST-01',
        brand: 'Volvo',
        model: 'B8RLE',
        year: 2024,
        capacity: 44,
        status: 'disponible',
      },
    ]);
    (busService.update as any).mockResolvedValueOnce({ id: 'bus-1', status: 'en_mantenimiento' });

    renderBuses();
    const user = userEvent.setup();

    await waitFor(() => {
      expect(screen.getByText('TEST-01')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /a mantención/i }));

    await waitFor(() => {
      expect(busService.update).toHaveBeenCalledWith('bus-1', { status: 'en_mantenimiento' });
      expect(screen.getByText('En Mantención')).toBeInTheDocument();
    });
  });
});
