import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTimerStore = create(
  persist(
    (set) => ({
      riders: [],
      tracks: [],
      attempts: [],
      addRider: (rider) =>
        set((state) => ({ riders: [...state.riders, rider] })),
      addTrack: (track) =>
        set((state) => ({ tracks: [...state.tracks, track] })),
      addAttempt: (attempt) =>
        set((state) => ({ attempts: [...state.attempts, attempt] })),
      setAttempts: (attempts) => set({ attempts }),
    }),
    { name: 'timer-storage' }
  )
);
export default useTimerStore;
