import { create } from 'zustand';

export const useStyleStore = create(set => ({
  enabled: false, // 🔒 FEATURE FLAG
  selectedStyle: null,
  savedStyles: [],

  enablePreview: () => set({ enabled: true }),

  selectStyle: style => set({ selectedStyle: style }),

  saveStyle: style =>
    set(state => ({
      savedStyles: [...state.savedStyles, style],
    })),
}));
