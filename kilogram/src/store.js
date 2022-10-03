import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  isNewFeedVisible: null,
  isBlackout: null,
  setIsBlackout: (input) => set({isBlackout: input}),
  photoURL: "",
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
  setIsNewFeedVisible: (input) => set({ isNewFeedVisible: input }),
  setPhotoURL: (input) => set({ photoURL: input }),
}));

export default useStore;
  