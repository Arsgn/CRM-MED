import { create } from "zustand";

interface ISectionStore {
  active: string;
  setActive: (section: string) => void;
}

export const useSectionStore = create<ISectionStore>((set) => ({
  active: "",
  setActive: (active) => set({ active }),
}));