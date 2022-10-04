import create from "zustand";

const useStore = create((set) => ({
  displayName: "",
  uid: "",
  isLoggedIn: null,
  isNewFeedVisible: null,
  isBlackout: null,
  preview: null,
  photoUploadFile: null,
  photoUploadURL: "",
  photoURL: "https://firebasestorage.googleapis.com/v0/b/kilogram-react-clone.appspot.com/o/default_profile.jpg?alt=media&token=fc127029-5401-4ec7-88cd-da6c13f1142es",
  setIsBlackout: (input) => set({isBlackout: input}),
  setDisplayName: (input) => set({ displayName: input }),
  setUid: (input) => set({ uid: input }),
  setIsLoggedIn: (input) => set({ isLoggedIn: input }),
  setIsNewFeedVisible: (input) => set({ isNewFeedVisible: input }),
  setPhotoURL: (input) => set({ photoURL: input }),
  setPhotoUploadURL: (input) => set({photoUploadURL: input}),
  setPhotoUploadFile: (input) => set({photoUploadFile: input}),
  setPreview: (input) => set({preview: input})
}));

export default useStore;
