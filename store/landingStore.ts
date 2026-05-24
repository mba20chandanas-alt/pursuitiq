import { create } from "zustand"

interface LandingState {
  activeModal: string | null

  openModal: (
    modal: string
  ) => void

  closeModal: () => void
}

export const useLandingStore =
  create<LandingState>((set) => ({
    activeModal: null,

    openModal: (modal) =>
      set({
        activeModal: modal,
      }),

    closeModal: () =>
      set({
        activeModal: null,
      }),
  }))