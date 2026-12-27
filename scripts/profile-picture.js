
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://ffegqcsfisybpozknigr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_H-4gXUeQfeoGgGJ3NUUFRg_lc3mPVlI';

const authStorage = {
    getItem: async (key) =>
        localStorage.getItem(key) ?? sessionStorage.getItem(key),

    setItem: async (key, value) => {
        if (
            sessionStorage.getItem(key) !== null &&
            localStorage.getItem(key) === null
        ) {
            sessionStorage.setItem(key, value);
        } else {
            localStorage.setItem(key, value);
        }
    },

    removeItem: async (key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
    }
};

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
        auth: {
            storage: authStorage,
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

function initializeProfilePhoto() {
    const photo = document.getElementById('indexProfilePhoto');
    const defaultIcon = document.getElementById('indexDefaultProfileIcon');

    if (!photo || !defaultIcon) {
        console.warn('TEAM UNITY: Profile photo elements not found.');
        return;
    }

    let requestNumber = 0;

    function showDefaultIcon() {
        photo.hidden = true;
        photo.removeAttribute('src');
        defaultIcon.hidden = false;
    }

    async function loadProfilePhoto(user) {
        const currentRequest = ++requestNumber;

        if (!user) {
            showDefaultIcon();
            return;
        }

        const path = user.user_metadata?.profile_photo_path;

        if (!path) {
            console.warn('TEAM UNITY: No profile_photo_path in user metadata.');
            showDefaultIcon();
            return;
        }

        try {
            const { data, error } = await supabase.storage
                .from('profile-photos')
                .createSignedUrl(path, 60 * 60);

            if (error) {
                throw error;
            }

            if (!data?.signedUrl) {
                throw new Error('Supabase did not return a signed URL.');
            }

            if (currentRequest !== requestNumber) return;

            photo.onload = () => {
                if (currentRequest !== requestNumber) return;

                photo.hidden = false;
                defaultIcon.hidden = true;
            };

            photo.onerror = () => {
                if (currentRequest !== requestNumber) return;

                console.error('TEAM UNITY: Profile image failed to load.');
                showDefaultIcon();
            };

            photo.src = data.signedUrl;

        } catch (error) {
            if (currentRequest !== requestNumber) return;

            console.error(
                'TEAM UNITY: Profile photo loading failed:',
                error.message
            );

            showDefaultIcon();
        }
    }

    async function checkCurrentUser() {
        try {
            const { data, error } = await supabase.auth.getUser();

            if (error) throw error;

            await loadProfilePhoto(data.user);

        } catch (error) {
            console.error(
                'TEAM UNITY: Could not retrieve authenticated user:',
                error.message
            );

            showDefaultIcon();
        }
    }

    checkCurrentUser();

    supabase.auth.onAuthStateChange((event, session) => {
        if (
            event === 'SIGNED_IN' ||
            event === 'SIGNED_OUT' ||
            event === 'USER_UPDATED' ||
            event === 'TOKEN_REFRESHED'
        ) {
            loadProfilePhoto(session?.user ?? null);
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProfilePhoto);
} else {
    initializeProfilePhoto();
}
