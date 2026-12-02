import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export type PopupId = "first" | "second" | "third"

interface PopupStore {
  activePopup: PopupId | null
  queuedPopups: PopupId[]
  dismissedPopups: PopupId[]

  showPopup: (id: PopupId) => void
  closePopup: (id: PopupId, remember?: boolean) => void
}

export const usePopupStore = create<PopupStore>()(
  persist(
    (set, get) => ({
      activePopup: null,
      queuedPopups: [],
      dismissedPopups: [],

      showPopup: (id) => {
        const {
          activePopup,
          queuedPopups,
          dismissedPopups,
        } = get()

        // Do not show previously dismissed popups.
        if (dismissedPopups.includes(id)) return

        // Avoid duplicate popups.
        if (activePopup === id || queuedPopups.includes(id)) return

        // Show immediately if no popup is active.
        if (!activePopup) {
          set({ activePopup: id })
          return
        }

        // Otherwise queue the popup.
        set({
          queuedPopups: [...queuedPopups, id],
        })
      },

      closePopup: (id, remember = true) => {
        const {
          activePopup,
          queuedPopups,
          dismissedPopups,
        } = get()

        // Only close the currently active popup.
        if (activePopup !== id) return

        const updatedDismissals = remember
          ? [...new Set([...dismissedPopups, id])]
          : dismissedPopups

        // Find the next popup that has not been dismissed.
        const nextPopup = queuedPopups.find(
          (popup) => !updatedDismissals.includes(popup)
        )

        set({
          activePopup: nextPopup ?? null,
          queuedPopups: nextPopup
            ? queuedPopups.filter((popup) => popup !== nextPopup)
            : [],
          dismissedPopups: updatedDismissals,
        })
      },
    }),
    {
      name: "helping-hands-popup",
      storage: createJSONStorage(() => localStorage),

      // Only persist manually dismissed popups.
      partialize: (state) => ({
        dismissedPopups: state.dismissedPopups,
      }),
    }
  )
)