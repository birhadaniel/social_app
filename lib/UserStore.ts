import { create } from "zustand";
import { User } from "@/lib/types";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (id: string, updatedData: Partial<User>) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  updateUser: (id, updatedData) =>
    set((state) =>
      state.user && state.user.id.toString() === id
        ? { user: { ...state.user, ...updatedData } }
        : state
    ),
  clearUser: () => set({ user: null }),
}));
