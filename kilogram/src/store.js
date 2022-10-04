import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  isNewFeedVisible: null,
  isBlackout: null,
  photoURL:
    "https://firebasestorage.googleapis.com/v0/b/kilogram-react-clone.appspot.com/o/default_profile.jpg?alt=media&token=fc127029-5401-4ec7-88cd-da6c13f1142es",
  feeds: null,
  setIsBlackout: (input) => set({ isBlackout: input }),
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
  setIsNewFeedVisible: (input) => set({ isNewFeedVisible: input }),
  setPhotoURL: (input) => set({ photoURL: input }),
  setFeeds: (input) => set({ null: input }),
}));

export default useStore;
