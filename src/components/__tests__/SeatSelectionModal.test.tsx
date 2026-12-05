import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SeatSelectionModal } from '../SeatSelectionModal';
import type { Seat, Trip } from '../../types';

const mockTrip: Trip = {
  id: 'trip-1',
  route_id: 'route-1',
  bus_id: 'bus-1',
  driver_id: 'driver-1',
  route: 'Santiago → Valparaíso',
  origin: 'Santiago',
  destination: 'Valparaíso',
  date: '2026-12-10',
  time: '09:00',
  departure_time: '2026-12-10T09:00:00',
  price: 12000,
  status: 'Programado',
};

const mockSeats: Seat[] = [
  { id: 's1', bus_id: 'bus-1', seat_number: 1, status: 'available' },
  { id: 's2', bus_id: 'bus-1', seat_number: 2, status: 'reserved' },
  { id: 's3', bus_id: 'bus-1', seat_number: 3, status: 'available' },
  { id: 's4', bus_id: 'bus-1', seat_number: 4, status: 'available' },
];

describe('SeatSelectionModal — Selección Visual de Asientos', () => {
  it('debe mostrar indicador de carga y deshabilitar el botón cuando loadingSeats es true', () => {
    render(
      <SeatSelectionModal
        trip={mockTrip}
        seats={[]}
        selectedSeats={[]}
        onToggleSeat={vi.fn()}
        loadingSeats={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByText(/cargando disponibilidad del bus/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /elige al menos 1 asiento/i })).toBeDisabled();
  });

  it('debe permitir seleccionar un asiento disponible y mantener los ocupados deshabilitados', async () => {
    const onToggleSeat = vi.fn();
    const user = userEvent.setup();

    render(
      <SeatSelectionModal
        trip={mockTrip}
        seats={mockSeats}
        selectedSeats={[]}
        onToggleSeat={onToggleSeat}
        loadingSeats={false}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />
    );

    const seat1Btn = screen.getByRole('button', { name: '01' });
    const seat2Btn = screen.getByRole('button', { name: '02' });

    expect(seat2Btn).toBeDisabled();
    expect(seat1Btn).not.toBeDisabled();

    await user.click(seat1Btn);
    expect(onToggleSeat).toHaveBeenCalledWith(1);
  });

  it('debe calcular el precio total en el botón de confirmación cuando hay asientos seleccionados', async () => {
    const onConfirm = vi.fn();
    const user = userEvent.setup();

    render(
      <SeatSelectionModal
        trip={mockTrip}
        seats={mockSeats}
        selectedSeats={[1, 3]}
        onToggleSeat={vi.fn()}
        loadingSeats={false}
        onClose={vi.fn()}
        onConfirm={onConfirm}
      />
    );

    const confirmBtn = screen.getByRole('button', {
      name: /continuar a pagar \(2 asientos - \$ 24\.000 clp\)/i,
    });
    expect(confirmBtn).toBeEnabled();

    await user.click(confirmBtn);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
