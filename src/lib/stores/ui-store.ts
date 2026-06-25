import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  isMobileMenuOpen: boolean;
  isContactDialogOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setContactDialogOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      isMobileMenuOpen: false,
      isContactDialogOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      setContactDialogOpen: (open) => set({ isContactDialogOpen: open }),
      toggleMobileMenu: () =>
        set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
    }),
    { name: 'ui-store' }
  )
);
