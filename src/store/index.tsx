import { Station } from "@/constants/types";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from "zustand";
import { createJSONStorage, persist, PersistOptions } from 'zustand/middleware';

interface RadioStore {
    stations: Station[] | null,
    setStations: (stations: Station[]) => void,
    isPlaying: boolean,
    setIsPlaying: (isPlaying: boolean) => void,
    selectedStation: Station | null,
    setSelectedStation: (selectedStation: Station | null) => void,
    savedStations: Station[],
    addSavedStation: (station: Station) => void,
    removeSavedStation: (station: Station) => void,
    isStationSaved: (station: Station) => boolean,
};

interface RadioUser {
    user: {
        uid: string,
        displayName: string | null,
        email: string | null,
        photoURL: string | null,
        country: string | null,
        countryCode: string | null,
        gender: string | null,
        tags: string[] | null,

    } | null,
    updateUser: (user: RadioUser) => void,
    clearUser: () => void,
}

export const useRadioStore = create<RadioStore>()(
    persist(
        (set, get) => ({
            stations: null,
            setStations: (stations: Station[]) => set({ stations }),
            isPlaying: false,
            setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),
            selectedStation: null,
            setSelectedStation: (selectedStation: Station | null) => set({ selectedStation }),
            savedStations: [],
            addSavedStation: (station: Station) => set((state) => ({ savedStations: [...state.savedStations, station] })),
            removeSavedStation: (station: Station) => set((state) => ({ savedStations: state.savedStations.filter((s) => s.stationuuid !== station.stationuuid) })),
            isStationSaved: (station: Station) => get().savedStations.some((s: Station) => s.stationuuid === station.stationuuid),
        }),
        {
            name: 'radio-storage',
            storage: createJSONStorage(() => AsyncStorage),
        } as PersistOptions<RadioStore>
    )
);

export const useRadioUserStore = create<RadioUser>()(
    persist(
        (set, get) => ({
            user: null as RadioUser | null,
            updateUser: (user: RadioUser) => set({ user }),
            clearUser: () => set({ user: null }),
        }),
        {
            name: 'radio-user-storage',
            storage: createJSONStorage(() => AsyncStorage),
        } as PersistOptions<RadioUser>
    )
);


