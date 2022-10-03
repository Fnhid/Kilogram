import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  isNewFeedVisible: null,
  isBlackout: null,
  setIsBlackout: (input) => set({isBlackout: input}),
  photoURL: "https://firebasestorage.googleapis.com/v0/b/kilogram-react-clone.appspot.com/o/default_profile.jpg?alt=media&token=fc127029-5401-4ec7-88cd-da6c13f1142e",
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
  setIsNewFeedVisible: (input) => set({ isNewFeedVisible: input }),
  setPhotoURL: (input) => set({ photoURL: input }),
}));

export default useStore;
  