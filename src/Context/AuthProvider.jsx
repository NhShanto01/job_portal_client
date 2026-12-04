import { useCallback, useEffect, useRef, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import AuthContext from './AuthContext';
import auth from '../firebase/firebase.init';
import { secureApi } from '../api/client';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // name, photo and role typed into the register form
    const newProfile = useRef(null);

    const createUser = useCallback(async (email, password, profile) => {
        newProfile.current = profile;
        try {
            return await createUserWithEmailAndPassword(auth, email, password);
        } catch (error) {
            newProfile.current = null;
            throw error;
        }
    }, []);

    const loginUser = useCallback((email, password) => signInWithEmailAndPassword(auth, email, password), []);
    const loginWithGoogle = useCallback(() => signInWithPopup(auth, googleProvider), []);
    const resetPassword = useCallback((email) => sendPasswordResetEmail(auth, email), []);
    const logOutUser = useCallback(() => signOut(auth), []);

    const updateAccount = useCallback(async (changes) => {
        const { data } = await secureApi.patch('/users/me', changes);
        await updateProfile(auth.currentUser, { displayName: data.user.name });
        setUser(previous => ({ ...previous, displayName: data.user.name, photoURL: data.user.photoURL || previous.photoURL }));
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setLoading(true);

            if (!currentUser) {
                setUser(null);
                await secureApi.post('/logout').catch(error => console.error('Logout cleanup failed:', error));
                setLoading(false);
                return;
            }

            const profile = newProfile.current;
            newProfile.current = null;
            const name = profile?.name || currentUser.displayName || '';
            const photoURL = profile?.photoURL || currentUser.photoURL
                || currentUser.providerData.find(provider => provider.photoURL)?.photoURL || '';
            const signedIn = { uid: currentUser.uid, email: currentUser.email, displayName: name, photoURL };

            try {
                if (profile) await updateProfile(currentUser, { displayName: name });
                // 1. get the server login cookie, 2. load (or create) the stored profile
                await secureApi.post('/jwt', { idToken: await currentUser.getIdToken() });
                const res = await secureApi.post('/users', { name, photoURL, role: profile?.role });
                // what is saved in our database wins over the Firebase copy
                const saved = res.data.user;
                setUser({ ...signedIn, displayName: saved.name || name, photoURL: saved.photoURL || photoURL, role: saved.role });
            } catch (error) {
                console.error('Could not load the account from the server:', error);
                setUser({ ...signedIn, role: null });
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const authInfo = { user, loading, createUser, loginUser, loginWithGoogle, resetPassword, logOutUser, updateAccount };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
