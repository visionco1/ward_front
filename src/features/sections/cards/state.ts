import { create } from "zustand";

type TState = {
  item?: TCard | null;
  openModal: boolean;
};

type TActions = {
  setItem: (e: TState["item"]) => void;
  setOpenModal: (e: TState["openModal"]) => void;
};

const initData = {
  openModal: false,
};

export const useCardsUser = create<TState & TActions>((set) => ({
  ...initData,
  setItem: (item) => set(() => ({ item })),
  setOpenModal: (openModal) => set(() => ({ openModal })),
}));
