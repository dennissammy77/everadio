import { Station } from "@/constants/types";
import { create } from "zustand";

interface RadioStore {
    stations: Station[] | null,
    setStations: (stations: Station[]) => void,
    isPlaying: boolean,
    setIsPlaying: (isPlaying: boolean) => void,
    selectedStation: Station | null,
    setSelectedStation: (selectedStation: Station) => void,
};

export const useRadioStore = create<RadioStore>((set) => ({
    stations: null,
    setStations: (stations: Station[]) => set({ stations }),
    isPlaying: false,
    setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),
    selectedStation: null,
    setSelectedStation: (selectedStation: Station) => set({ selectedStation }),
}));

