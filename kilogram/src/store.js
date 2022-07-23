import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
}));

export default useStore;
