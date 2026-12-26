import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GalleryFilter } from "./resort-data";

export interface BagLine {
  id: string;
  quantity: number;
}
interface ResortState {
  activeIndex: number;
  virtualIndex: number;
  occupancyId: string;
  multiplier: number;
  bag: BagLine[];
  drawerOpen: boolean;
  galleryFilter: GalleryFilter;
  gallerySearch: string;
  searchOpen: boolean;
  highlight: string | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  phone: string;
  go: (delta: number, count: number) => void;
  jump: (i: number, count: number) => void;
  setOccupancy: (id: string, m: number) => void;
  add: (id: string) => void;
  setQty: (id: string, q: number) => void;
  remove: (id: string) => void;
  clearBag: () => void;
  setDrawer: (o: boolean) => void;
  setFilter: (f: GalleryFilter) => void;
  setSearch: (s: string) => void;
  toggleSearch: () => void;
  setHighlight: (h: string | null) => void;
  setField: (k: "checkIn" | "checkOut" | "guestName" | "phone", v: string) => void;
  setGuests: (n: number) => void;
}
const mod = (n: number, m: number) => ((n % m) + m) % m;

export const useResortStore = create<ResortState>()(
  persist(
    (set, get) => ({
      activeIndex: 0,
      virtualIndex: 0,
      occupancyId: "couple",
      multiplier: 1,
      bag: [],
      drawerOpen: false,
      galleryFilter: "All",
      gallerySearch: "",
      searchOpen: false,
      highlight: null,
      checkIn: "",
      checkOut: "",
      guests: 2,
      guestName: "",
      phone: "",
      go: (d, c) => {
        const v = get().virtualIndex + d;
        set({ virtualIndex: v, activeIndex: mod(v, c) });
      },
      jump: (i, c) => {
        const { virtualIndex, activeIndex } = get();
        let d = i - activeIndex;
        if (d > c / 2) d -= c;
        if (d < -c / 2) d += c;
        set({ virtualIndex: virtualIndex + d, activeIndex: mod(i, c) });
      },
      setOccupancy: (id, m) => set({ occupancyId: id, multiplier: m }),
      add: (id) =>
        set((s) => ({
          bag: s.bag.some((l) => l.id === id)
            ? s.bag.map((l) => (l.id === id ? { ...l, quantity: l.quantity + 1 } : l))
            : [...s.bag, { id, quantity: 1 }],
        })),
      setQty: (id, q) =>
        set((s) => ({
          bag:
            q <= 0
              ? s.bag.filter((l) => l.id !== id)
              : s.bag.map((l) => (l.id === id ? { ...l, quantity: Math.min(20, q) } : l)),
        })),
      remove: (id) => set((s) => ({ bag: s.bag.filter((l) => l.id !== id) })),
      clearBag: () => set({ bag: [] }),
      setDrawer: (o) => set({ drawerOpen: o }),
      setFilter: (f) => set({ galleryFilter: f }),
      setSearch: (s) => set({ gallerySearch: s }),
      toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
      setHighlight: (h) => set({ highlight: h }),
      setField: (k, v) => set({ [k]: v } as Partial<ResortState>),
      setGuests: (n) => set({ guests: Math.min(12, Math.max(1, n)) }),
    }),
    {
      name: "seashore_stay_bag",
      skipHydration: true,
      partialize: (s) => ({
        bag: s.bag,
        occupancyId: s.occupancyId,
        multiplier: s.multiplier,
        guests: s.guests,
        guestName: s.guestName,
        phone: s.phone,
        checkIn: s.checkIn,
        checkOut: s.checkOut,
      }),
    },
  ),
);

export const bagCount = (bag: BagLine[]) => bag.reduce((n, l) => n + l.quantity, 0);
export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
