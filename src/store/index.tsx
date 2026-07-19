import { create } from "zustand";

interface RadioStore {
    stations: null,
}

export const useRadioStore = create<RadioStore>((set) => ({
    stations: null,

}))

