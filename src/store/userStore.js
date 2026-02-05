import { create } from "zustand";

export const useStore = create((set, get) => ({
  /* =========================
     APP FLOW
  ========================== */
  isSplashDone: false,

  finishSplash: () =>
    set({
      isSplashDone: true,
    }),

  /* =========================
     AUTH STATE (FIXED)
  ========================== */
  isAuthenticated: false,
  user: null,

  // 🔁 Redirect handling
  redirectAfterLogin: null,

  setRedirectAfterLogin: route =>
    set({
      redirectAfterLogin: route,
    }),

  login: userData =>
    set({
      isAuthenticated: true,
      user: userData,
      redirectAfterLogin: null, // ✅ clear after login
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
      redirectAfterLogin: null,

      // reset app flow safely
      serviceType: null,
      selectedShop: null,
      selectedServices: [],
      booking: null,

      isSplashDone: true, // ✅ splash should NOT reappear
    }),

  /* =========================
     SERVICE TYPE (LOCKED)
     'SALON' | 'BEAUTY_PARLOUR'
  ========================== */
  serviceType: null,

  setServiceType: type => {
    const current = get().serviceType;
    if (current) return; // 🔒 lock after first selection
    set({ serviceType: type });
  },

  /* =========================
     SHOP SELECTION
  ========================== */
  selectedShop: null,

  setSelectedShop: shop =>
    set({
      selectedShop: shop,
    }),

  /* =========================
     SERVICES
  ========================== */
  selectedServices: [],

  toggleService: service => {
    const services = get().selectedServices;
    const exists = services.find(s => s.id === service.id);

    set({
      selectedServices: exists
        ? services.filter(s => s.id !== service.id)
        : [...services, service],
    });
  },

  clearServices: () =>
    set({
      selectedServices: [],
    }),

  /* =========================
     BOOKING
  ========================== */
  booking: null,

  setBooking: booking =>
    set({
      booking,
    }),

  /* =========================
     DERIVED SELECTORS
  ========================== */
  isSalon: () => get().serviceType === "SALON",
  isBeauty: () => get().serviceType === "BEAUTY_PARLOUR",

  hasSelectedServices: () => get().selectedServices.length > 0,
}));
