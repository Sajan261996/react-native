import { create } from 'zustand';

export const useBookingStore = create(() => ({
  activeBooking: null,
  eta: null,
  queueStatus: null,
}));
