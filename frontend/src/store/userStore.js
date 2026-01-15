import { create } from 'zustand'

const useUserStore = create((set) => ({
  user: {},  
  setUser: (user) => set({ user: user }),

  token: "",
  setToken: (token) => set({ token: token }),
}));

export default useUserStore;