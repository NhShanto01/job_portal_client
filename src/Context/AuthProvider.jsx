import { useCallback, useEffect, useRef, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import AuthContext from './AuthContext';
import auth from '../firebase/firebase.init';
import Swal from 'sweetalert2';
import { secureApi } from '../api/client';

const googleProvider = new GoogleAuthProvider();

// gets the server login cookie for a Firebase account
const loginToServer = async (account) => {
    if (!account.emailVerified) await account.reload().catch(error => console.error('Could not refresh the account:', error));
    let { token, claims } = await account.getIdTokenResult();
    // right after verifying, the saved token still says unverified
    if (account.emailVerified && !claims.email_verified) token = await account.getIdToken(true);
    await secureApi.post('/jwt', { idToken: token });
};

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // name, photo and role typed into the register form
    const newProfile = useRef(null);

    const createUser = useCallback(async (email, password, profile) => {
        newProfile.current = profile;
        try {
            const credential = await createUserWithEmailAndPassword(auth, email, password);
            // the banner offers to send it again if this fails
            sendEmailVerification(credential.user).catch(error => console.error('Could not send the verification email:', error));
            return credential;
        } catch (error) {
            newProfile.current = null;
            throw error;
        }
    }, []);

    const loginUser = useCallback((email, password) => signInWithEmailAndPassword(auth, email, password), []);
    // role is used only when this Google account is new here
    const loginWithGoogle = useCallback(async (role) => {
        newProfile.current = role ? { role } : null;
        try {
            return await signInWithPopup(auth, googleProvider);
        } catch (error) {
            newProfile.current = null;
            throw error;
        }
    }, []);
    const resetPassword = useCallback((email) => sendPasswordResetEmail(auth, email), []);
    const resendVerification = useCallback(() => sendEmailVerification(auth.currentUser), []);
    // asks again after the user says the link was opened; true when verification is done
    const checkVerification = useCallback(async () => {
        await auth.currentUser.reload();
        await loginToServer(auth.currentUser);
        const { data } = await secureApi.post('/users', {});
        setUser(previous => ({ ...previous, needsVerification: data.needsVerification }));
        return !data.needsVerification;
    }, []);
    // picks up changes made elsewhere, such as an admin's approval
    const refreshProfile = useCallback(async () => {
        const { data } = await secureApi.post('/users', {});
        setUser(previous => ({ ...previous, profile: data.user, needsVerification: data.needsVerification }));
        return data.user;
    }, []);
    const logOutUser = useCallback(() => signOut(auth), []);

    const updateAccount = useCallback(async (changes) => {
        const { data } = await secureApi.patch('/users/me', changes);
        await updateProfile(auth.currentUser, { displayName: data.user.name });
        setUser(previous => ({ ...previous, displayName: data.user.name, photoURL: data.user.photoURL || previous.photoURL, profile: data.user }));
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
                await loginToServer(currentUser);
                const res = await secureApi.post('/users', { name, photoURL, role: profile?.role });
                // what is saved in our database wins over the Firebase copy
                const saved = res.data.user;
                setUser({ ...signedIn, displayName: saved.name || name, photoURL: saved.photoURL || photoURL, role: saved.role, profile: saved, needsVerification: res.data.needsVerification });
            } catch (error) {
                if (error.response?.data?.code === 'ACCOUNT_REMOVED') {
                    Swal.fire({ icon: 'error', title: 'Account removed', text: error.response.data.message });
                    // signing out runs this listener again, which finishes the clean up
                    await signOut(auth);
                    return;
                }
                console.error('Could not load the account from the server:', error);
                setUser({ ...signedIn, role: null });
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const authInfo = { user, loading, createUser, loginUser, loginWithGoogle, resetPassword, logOutUser, updateAccount, resendVerification, checkVerification, refreshProfile };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
