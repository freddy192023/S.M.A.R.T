import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CheckoutModal } from '../CheckoutModal';
import { NotificationProvider } from '../../context/NotificationContext';
import type { Trip, User } from '../../types';

vi.mock('../../services/reservationService', () => ({
  reservationService: {
    create: vi.fn(),
  },
}));

vi.mock('../../lib/eventService', () => ({
  confirmarReservaConRPC: vi.fn().mockResolvedValue({ ok: true }),
  publicarReservaCreada: vi.fn().mockResolvedValue(undefined),
  publicarLog: vi.fn().mockResolvedValue(undefined),
}));

import { reservationService } from '../../services/reservationService';
import { confirmarReservaConRPC, publicarReservaCreada } from '../../lib/eventService';

const baseTrip: Trip = {
  id: 'trip-101',
  route_id: 'route-1',
  bus_id: 'bus-1',
  driver_id: 'driver-1',
  route: 'Santiago → Valparaíso',
  origin: 'Santiago',
  destination: 'Valparaíso',
  bus: 'ABCD-12',
  bus_model: 'Sprinter',
  date: '2026-12-10',
  time: '09:00',
  departure_time: '2026-12-10T09:00:00',
  price: 12000,
  status: 'Programado',
};

const mockUser: User = {
  id: 'usr-1',
  email: 'pasajero@smart.cl',
  full_name: 'Freddy Rivera',
  name: 'Freddy Rivera',
  phone: '+56912345678',
  role: 'pasajero',
};

describe('CheckoutModal — Cálculo de Precio y Confirmación de Reserva', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderCheckout = (trip = baseTrip, selectedSeats = [4, 8]) => {
    const onClose = vi.fn();
    const onSuccess = vi.fn();
    render(
      <NotificationProvider>
        <CheckoutModal
          trip={trip}
          selectedSeats={selectedSeats}
          currentUser={mockUser}
          onClose={onClose}
          onSuccess={onSuccess}
        />
      </NotificationProvider>
    );
    return { onClose, onSuccess };
  };

  it('debe calcular correctamente el total para múltiples asientos en CLP', () => {
    renderCheckout(baseTrip, [4, 8, 12]);

    expect(screen.getByText(/N° 4, N° 8, N° 12 \(3\)/i)).toBeInTheDocument();
    expect(screen.getByText(/^\$ 36\.000 CLP$/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /confirmar y pagar \$ 36\.000 clp/i })
    ).toBeInTheDocument();
  });

  it('debe convertir precios legacy menores a 500 multiplicando por 300 para calcular el total', () => {
    renderCheckout({ ...baseTrip, price: 35 }, [2, 5]);

    // 35 * 300 = 10.500 por asiento -> 21.000 total
    expect(screen.getByText(/^\$ 21\.000 CLP$/i)).toBeInTheDocument();
  });

  it('debe mostrar advertencia si no hay asientos seleccionados al confirmar', async () => {
    renderCheckout(baseTrip, []);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /confirmar y pagar \$ 0 clp/i }));

    await waitFor(() => {
      expect(screen.getByText(/debes seleccionar al menos un asiento/i)).toBeInTheDocument();
      expect(reservationService.create).not.toHaveBeenCalled();
    });
  });

  it('debe procesar el pago simulado, ejecutar RPC/PubSub y llamar onSuccess con el resumen', async () => {
    (reservationService.create as any)
      .mockResolvedValueOnce({
        id: 'res-1',
        reservation_code: 'SMART-111111',
        seat_number: 4,
        price: 12000,
        status: 'confirmed',
      })
      .mockResolvedValueOnce({
        id: 'res-2',
        reservation_code: 'SMART-222222',
        seat_number: 8,
        price: 12000,
        status: 'confirmed',
      });

    const { onSuccess } = renderCheckout(baseTrip, [8, 4]);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /confirmar y pagar \$ 24\.000 clp/i }));

    await waitFor(
      () => {
        expect(confirmarReservaConRPC).toHaveBeenCalledTimes(2);
        expect(reservationService.create).toHaveBeenCalledTimes(2);
        expect(publicarReservaCreada).toHaveBeenCalledTimes(2);
        expect(onSuccess).toHaveBeenCalledWith(
          expect.objectContaining({
            reservation_code: 'SMART-111111',
            combined_seats_str: 'N° 4, N° 8',
            total_price_calculated: 24000,
          })
        );
      },
      { timeout: 3000 }
    );
  });
});
