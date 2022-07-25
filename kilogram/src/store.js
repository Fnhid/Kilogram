import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  photoURL: "",
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
  setPhotoURL: (input) => set({ photoURL: input }),
}));

export default useStore;
