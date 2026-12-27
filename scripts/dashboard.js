
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// ==========================================
// CONFIGURATION
// ==========================================

const SUPABASE_URL = 'https://ffegqcsfisybpozknigr.supabase.co';

const SUPABASE_ANON_KEY =
    'sb_publishable_H-4gXUeQfeoGgYJ3NUUFRg_lc3mPVlI';

const GOOGLE_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbw6AOJlKXdU_vS5tgRSGaU0G3_bZ-mUR_ENrdWeetPTxA6Jhwi7Og-4rMMrh53SStft8w/exec';


// ==========================================
// SUPABASE CLIENT
// ==========================================

const authStorage = {
    getItem: async key =>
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

    removeItem: async key => {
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

const $ = selector => document.querySelector(selector);


// ==========================================
// PROFILE FIELDS
// ==========================================

const profileFields = [
    ['Full name', 'full_name'],
    ['Username', 'username'],
    ['Email', 'email'],
    ['Date of birth', 'date_of_birth'],
    ['Blood group', 'blood_group'],
    ['Gender', 'gender'],
    ['Contact number', 'contact_number'],
    ['WhatsApp number', 'whatsapp_number'],
    ['Emergency number', 'emergency_number'],
    ['Address', 'address'],
    ['Profession', 'profession'],
    ['Other profession', 'other_profession'],
    ['School', 'school_name'],
    ['School year', 'school_year'],
    ['College', 'college_name'],
    ['College year', 'college_year'],
    ['Work role', 'work_role'],
    ['Art forms', 'art_form'],
    ['Interested art form', 'interested_art_form'],
    ['Known art forms', 'known_art_forms'],
    ['Prior experience', 'prior_experience'],
    ['Experience details', 'experience_details'],
    ['Specialisation', 'specialisation'],
    ['Previously part of an organisation', 'previous_organization'],
    ['Organisation name', 'organization_name'],
    ['Other skills', 'other_skills'],
    ['Portfolio', 'portfolio_link'],
    ['Additional information', 'additional_information'],
    ['Availability', 'availability'],
    ['Outreach availability', 'outreach_availability'],
    ['Previous events', 'previous_events'],
    ['Previous event details', 'previous_event_details']
];

const editableFields = [
    'full_name',
    'date_of_birth',
    'blood_group',
    'gender',
    'contact_number',
    'whatsapp_number',
    'emergency_number',
    'address',
    'profession',
    'other_profession',
    'school_name',
    'school_year',
    'college_name',
    'college_year',
    'work_role',
    'interested_art_form',
    'known_art_forms',
    'other_skills',
    'portfolio_link',
    'additional_information'
];

let currentUser = null;
let currentProfile = null;
let verificationInProgress = false;


// ==========================================
// GENERAL HELPERS
// ==========================================

function showMessage(element, message, type = '') {
    if (!element) return;

    element.textContent = message;
    element.className = `inline-message ${type}`.trim();
}

function displayValue(value) {
    if (Array.isArray(value)) {
        return value.length ? value.join(', ') : 'Not provided';
    }

    if (value === null || value === undefined || value === '') {
        return 'Not provided';
    }

    if (typeof value === 'boolean') {
        return value ? 'Yes' : 'No';
    }

    return String(value);
}

function initials(name = 'Team Unity') {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0]?.toUpperCase() || '')
        .join('') || 'TU';
}


// ==========================================
// DASHBOARD NAVIGATION
// ==========================================

function initializeDashboardNavigation() {
    const navLinks = document.querySelectorAll(
        '.dashboard-nav .nav-link'
    );

    const sections = document.querySelectorAll(
        '.dashboard-section'
    );

    function showSection(sectionId, updateHistory = true) {
        const target = document.getElementById(sectionId);

        if (
            !target ||
            !target.classList.contains('dashboard-section')
        ) {
            return;
        }

        sections.forEach(section => {
            const isActive = section.id === sectionId;

            section.hidden = !isActive;
            section.classList.toggle('active', isActive);
        });

        navLinks.forEach(link => {
            const isActive = link.dataset.section === sectionId;

            link.classList.toggle('active', isActive);

            if (isActive) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (updateHistory) {
            history.replaceState(null, '', `#${sectionId}`);
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            showSection(link.dataset.section);
        });
    });

    window.addEventListener('hashchange', () => {
        const sectionId = window.location.hash.replace('#', '');
        showSection(sectionId || 'overview', false);
    });

    const initialSection = window.location.hash.replace('#', '');

    showSection(initialSection || 'overview', false);
}


// ==========================================
// DEFAULT PROFILE AVATAR
// ==========================================

function setDefaultSidebarAvatar() {
    const avatar = $('#sidebarAvatar');

    if (!avatar) return;

    avatar.replaceChildren();

    const icon = document.createElement('i');

    icon.className = 'bx bx-user-circle';
    icon.setAttribute('aria-hidden', 'true');

    avatar.appendChild(icon);
}


// ==========================================
// PROFILE PHOTO DISPLAY
// ==========================================

function showPhotoPreview(url) {
    const preview = $('#profilePhotoPreview');
    const defaultIcon = $('#defaultProfileIcon');
    const removeButton = $('#removePhotoButton');
    const sidebarAvatar = $('#sidebarAvatar');

    if (preview) {
        if (url) {
            preview.src = url;
            preview.hidden = false;
        } else {
            preview.removeAttribute('src');
            preview.hidden = true;
        }
    }

    if (defaultIcon) {
        defaultIcon.hidden = !!url;
    }

    if (sidebarAvatar) {
        sidebarAvatar.replaceChildren();

        if (url) {
            const sideImage = document.createElement('img');

            sideImage.src = url;
            sideImage.alt = 'Profile photo';

            sidebarAvatar.appendChild(sideImage);
        } else {
            const icon = document.createElement('i');

            icon.className = 'bx bx-user-circle';
            icon.setAttribute('aria-hidden', 'true');

            sidebarAvatar.appendChild(icon);
        }
    }

    if (removeButton) {
        removeButton.hidden = !url;
    }
}


// ==========================================
// LOAD PROFILE PHOTO
// ==========================================

async function loadProfilePhoto(user) {
    const path = user.user_metadata?.profile_photo_path;

    if (!path) {
        showPhotoPreview(null);
        return;
    }

    const { data, error } = await supabase.storage
        .from('profile-photos')
        .createSignedUrl(path, 60 * 60);

    if (error) {
        console.warn('Could not load profile photo:', error.message);
        showPhotoPreview(null);
        return;
    }

    showPhotoPreview(data.signedUrl);
}


// ==========================================
// UPLOAD PROFILE PHOTO
// ==========================================

async function uploadProfilePhoto(file) {
    if (!file || !currentUser) return;

    const message = $('#photoMessage');

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        showMessage(message, 'Choose a JPG, PNG or WEBP image.', 'error');
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        showMessage(message, 'Your photo must be smaller than 5 MB.', 'error');
        return;
    }

    const button = document.querySelector('.upload-photo-button');

    if (!button) return;

    button.disabled = true;
    button.textContent = 'Uploading...';

    let uploadedPath = null;

    try {
        const extension = file.type === 'image/jpeg'
            ? 'jpg'
            : file.type.split('/')[1];

        const path = `${currentUser.id}/${Date.now()}.${extension}`;

        const { error: uploadError } = await supabase.storage
            .from('profile-photos')
            .upload(path, file, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) throw uploadError;

        uploadedPath = path;

        const { data: updated, error: updateError } =
            await supabase.auth.updateUser({
                data: {
                    profile_photo_path: path
                }
            });

        if (updateError) throw updateError;

        const previousPath =
            currentUser.user_metadata?.profile_photo_path;

        currentUser = updated.user;

        await loadProfilePhoto(currentUser);

        if (previousPath && previousPath !== path) {
            await supabase.storage
                .from('profile-photos')
                .remove([previousPath]);
        }

        showMessage(
            message,
            'Profile photo updated successfully.',
            'success'
        );

    } catch (error) {
        if (uploadedPath) {
            await supabase.storage
                .from('profile-photos')
                .remove([uploadedPath]);
        }

        showMessage(
            message,
            error.message || 'Could not upload your photo.',
            'error'
        );

    } finally {
        button.disabled = false;
        button.textContent = 'Upload photo';

        if ($('#profilePhotoInput')) {
            $('#profilePhotoInput').value = '';
        }
    }
}


// ==========================================
// REMOVE PROFILE PHOTO
// ==========================================

async function removeProfilePhoto() {
    if (!currentUser) return;

    const path = currentUser.user_metadata?.profile_photo_path;

    if (!path) return;

    const button = $('#removePhotoButton');

    if (!button) return;

    button.disabled = true;

    try {
        const { data: updated, error } = await supabase.auth.updateUser({
            data: {
                profile_photo_path: null
            }
        });

        if (error) throw error;

        currentUser = updated.user;

        showPhotoPreview(null);

        const { error: deleteError } = await supabase.storage
            .from('profile-photos')
            .remove([path]);

        if (deleteError) {
            console.warn('Storage cleanup failed:', deleteError.message);
        }

        showMessage(
            $('#photoMessage'),
            'Profile photo removed.',
            'success'
        );

    } catch (error) {
        showMessage(
            $('#photoMessage'),
            error.message || 'Could not remove your photo.',
            'error'
        );

    } finally {
        button.disabled = false;
    }
}


// ==========================================
// MEMBER VERIFICATION UI
// ==========================================

function updateVerificationUI(profile) {
    const button = $('#verifyButton');
    const status = $('#profileStatus');

    if (!button || !status) return;

    button.classList.remove('verified');

    if (profile.verified === true) {
        status.textContent = 'Verified';

        button.innerHTML = 'Official Member';
        button.classList.add('verified');
        button.disabled = true;

    } else if (profile.verification_requested === true) {
        status.textContent = 'Verification Pending';

        button.innerHTML =
            '<i class="bx bx-time-five"></i> Request Submitted';

        button.disabled = true;

    } else {
        status.textContent = 'Registered';

        button.innerHTML = 'Get Verified';
        button.disabled = false;
    }
}


// ==========================================
// VERIFICATION INFO POPUP
// ==========================================

function initializeVerificationInfo() {
    const infoButton = $('#verificationInfoButton');
    const infoPopup = $('#verificationInfoPopup');

    if (!infoButton || !infoPopup) return;

    function closePopup() {
        infoPopup.hidden = true;
        infoButton.setAttribute('aria-expanded', 'false');
    }

    infoButton.addEventListener('click', event => {
        event.stopPropagation();

        const isOpening = infoPopup.hidden;

        infoPopup.hidden = !isOpening;

        infoButton.setAttribute(
            'aria-expanded',
            String(isOpening)
        );
    });

    infoPopup.addEventListener('click', event => {
        event.stopPropagation();
    });

    document.addEventListener('click', event => {
        if (!event.target.closest('.verification-info')) {
            closePopup();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closePopup();
        }
    });
}


// ==========================================
// SEND VERIFICATION EMAIL
// GOOGLE APPS SCRIPT
// ==========================================

async function sendVerificationEmail(session) {
    const response = await fetch(
        GOOGLE_SCRIPT_URL,
        {
            method: 'POST',

            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },

            body: JSON.stringify({
                action: 'verification_request',
                access_token: session.access_token
            })
        }
    );

    if (!response.ok) {
        throw new Error(
            'Google Apps Script could not process the request.'
        );
    }

    const result = await response.json();

    if (!result.success) {
        throw new Error(
            result.message || 'Verification email could not be sent.'
        );
    }

    return result;
}


// ==========================================
// REQUEST MEMBER VERIFICATION
// ==========================================

async function requestVerification() {
    const button = $('#verifyButton');
    const message = $('#verificationMessage');

    if (!button || !currentUser || !currentProfile) return;

    if (verificationInProgress) return;

    if (currentProfile.verified === true) return;

    if (currentProfile.verification_requested === true) return;

    verificationInProgress = true;

    button.disabled = true;

    button.innerHTML =
        '<i class="bx bx-loader-alt bx-spin"></i> Submitting...';

    showMessage(message, '');

    let requestSaved = false;

    try {
        // 1. Confirm the current session.

        const {
            data: { session },
            error: sessionError
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
            throw new Error(
                'Your session has expired. Please log in again.'
            );
        }

        // 2. Save verification request in Supabase.

        const { data, error } = await supabase.rpc(
            'request_member_verification'
        );

        if (error) throw error;

        if (!data || data.success !== true) {
            throw new Error(
                data?.message || 'Could not submit your verification request.'
            );
        }

        requestSaved = true;

        // 3. Refresh the actual database profile.

        const {
            data: updatedProfile,
            error: refreshError
        } = await supabase
            .from('registrations')
            .select('*')
            .eq('user_id', currentUser.id)
            .single();

        if (refreshError) throw refreshError;

        currentProfile = updatedProfile;

        updateVerificationUI(currentProfile);

        // 4. Send admin notification only for a new request.

        if (data.alreadyRequested === true) {
            showMessage(
                message,
                'Your verification request has already been submitted.',
                'success'
            );

            return;
        }

        // 5. Notify the admin through Google Apps Script.

        showMessage(
            message,
            'Request saved. Sending admin notification...',
            ''
        );

        try {
            const emailResult = await sendVerificationEmail(session);

            showMessage(
                message,
                emailResult.alreadySent
                    ? 'Your request is saved. The admin notification was already sent.'
                    : 'Your verification request was submitted and the admin was notified successfully!',
                'success'
            );

        } catch (emailError) {
            console.error(
                'Admin notification error:',
                emailError
            );

            showMessage(
                message,
                'Your verification request was saved, but the admin email could not be confirmed. Please contact TEAM UNITY support.',
                'error'
            );
        }

    } catch (error) {
        console.error(
            'Verification request error:',
            error
        );

        showMessage(
            message,
            requestSaved
                ? 'Your request was saved, but something went wrong while updating the dashboard.'
                : error.message || 'Could not submit your request. Please try again.',
            'error'
        );

    } finally {
        verificationInProgress = false;

        if (currentProfile) {
            updateVerificationUI(currentProfile);
        }
    }
}


// ==========================================
// RENDER PROFILE DETAILS
// ==========================================

function renderProfile(profile) {
    const container = $('#profileDetails');

    if (!container) return;

    container.replaceChildren();

    profileFields.forEach(([label, key]) => {
        if (!(key in profile)) return;

        const item = document.createElement('div');
        item.className = 'detail-item';

        const title = document.createElement('span');
        title.textContent = label;

        const value = document.createElement('strong');
        value.textContent = displayValue(profile[key]);

        item.append(title, value);
        container.append(item);
    });
}


// ==========================================
// EDIT PROFILE FORM
// ==========================================

function fillEditForm(profile) {
    const form = $('#profileForm');

    if (!form) return;

    editableFields.forEach(key => {
        const field = form.elements.namedItem(key);

        if (field) {
            field.value = profile[key] ?? '';
        }
    });
}


// ==========================================
// CONDITIONAL PROFESSION FIELDS
// ==========================================

function setConditionalProfessionFields() {
    const form = $('#profileForm');

    if (!form) return;

    const professionField = form.elements.namedItem('profession');

    if (!professionField) return;

    const profession = professionField.value;

    const fields = {
        School: ['school_name', 'school_year'],
        College: ['college_name', 'college_year'],
        Work: ['work_role'],
        Others: ['other_profession']
    };

    const relevant = fields[profession] || [];

    [
        'other_profession',
        'school_name',
        'school_year',
        'college_name',
        'college_year',
        'work_role'
    ].forEach(key => {
        const field = form.elements.namedItem(key);

        if (!field) return;

        field.disabled = !relevant.includes(key);

        if (field.disabled) {
            field.value = '';
        }
    });
}


// ==========================================
// LOAD DASHBOARD
// ==========================================

async function loadDashboard() {
    const profileDetails = $('#profileDetails');

    try {
        const {
            data: { session },
            error: sessionError
        } = await supabase.auth.getSession();

        if (sessionError) {
            throw new Error(`Session error: ${sessionError.message}`);
        }

        if (!session) {
            window.location.replace('./login.html');
            return;
        }

        const {
            data: { user },
            error: userError
        } = await supabase.auth.getUser();

        if (userError) {
            throw new Error(`Authentication error: ${userError.message}`);
        }

        if (!user) {
            window.location.replace('./login.html');
            return;
        }

        currentUser = user;

        const {
            data: profile,
            error: profileError
        } = await supabase
            .from('registrations')
            .select('*')
            .eq('user_id', user.id)
            .single();

        if (profileError) {
            if (profileError.code === 'PGRST116') {
                throw new Error(
                    'Your account is signed in, but your member registration could not be found. Please contact TEAM UNITY support.'
                );
            }

            throw new Error(
                `Profile loading error: ${profileError.message}`
            );
        }

        if (!profile) {
            throw new Error('Your member profile could not be found.');
        }

        currentProfile = profile;

        updateVerificationUI(profile);

        const name =
            profile.full_name ||
            user.email ||
            'Member';

        const welcomeTitle = $('#welcomeTitle');
        const sidebarName = $('#sidebarName');
        const sidebarRole = $('#sidebarRole');

        if (welcomeTitle) {
            welcomeTitle.textContent =
                `Welcome back, ${name.split(' ')[0]}`;
        }

        if (sidebarName) {
            sidebarName.textContent = name;
        }

        if (sidebarRole) {
            sidebarRole.textContent =
                (profile.registration_type || 'Member').toUpperCase();
        }

        setDefaultSidebarAvatar();

        try {
            await loadProfilePhoto(user);
        } catch (photoError) {
            console.warn('Profile photo error:', photoError);
            showPhotoPreview(null);
        }

        const statType = $('#statType');
        const statSince = $('#statSince');

        if (statType) {
            statType.textContent =
                profile.registration_type || 'Member';
        }

        if (statSince) {
            statSince.textContent = profile.created_at
                ? new Date(profile.created_at).toLocaleDateString(
                    undefined,
                    {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                    }
                )
                : '—';
        }

        renderProfile(profile);

        fillEditForm(profile);
        setConditionalProfessionFields();

        console.log(
            'TEAM UNITY dashboard loaded successfully.',
            {
                userId: user.id,
                email: user.email
            }
        );

    } catch (error) {
        console.error('Dashboard load error:', error);

        if (profileDetails) {
            profileDetails.textContent =
                error.message ||
                'Unable to load your dashboard. Please try again.';

            profileDetails.className = 'loading-text';
        }
    }
}


// ==========================================
// PROFILE PHOTO EVENTS
// ==========================================

$('#profilePhotoInput')?.addEventListener('change', event => {
    uploadProfilePhoto(event.target.files?.[0]);
});

$('#removePhotoButton')?.addEventListener(
    'click',
    removeProfilePhoto
);


// ==========================================
// VERIFICATION EVENTS
// ==========================================

$('#verifyButton')?.addEventListener(
    'click',
    requestVerification
);


// ==========================================
// VERIFICATION POPUP
// ==========================================

initializeVerificationInfo();


// ==========================================
// EDIT PROFILE EVENTS
// ==========================================

$('#editProfileButton')?.addEventListener('click', () => {
    if ($('#profileDetails')) {
        $('#profileDetails').hidden = true;
    }

    if ($('#profileForm')) {
        $('#profileForm').hidden = false;
    }

    if ($('#editProfileButton')) {
        $('#editProfileButton').hidden = true;
    }

    showMessage($('#profileMessage'), '');
});

$('#cancelEditButton')?.addEventListener('click', () => {
    if (currentProfile) {
        fillEditForm(currentProfile);
    }

    setConditionalProfessionFields();

    if ($('#profileForm')) {
        $('#profileForm').hidden = true;
    }

    if ($('#profileDetails')) {
        $('#profileDetails').hidden = false;
    }

    if ($('#editProfileButton')) {
        $('#editProfileButton').hidden = false;
    }
});

$('#profileForm')
    ?.elements.namedItem('profession')
    ?.addEventListener('change', setConditionalProfessionFields);


// ==========================================
// SAVE PROFILE CHANGES
// ==========================================

$('#profileForm')?.addEventListener('submit', async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const button = $('#saveProfileButton');

    if (!currentUser) {
        showMessage(
            $('#profileMessage'),
            'Please log in again.',
            'error'
        );
        return;
    }

    if (!form.reportValidity()) return;

    const updates = {
        other_profession: null,
        school_name: null,
        school_year: null,
        college_name: null,
        college_year: null,
        work_role: null
    };

    editableFields.forEach(key => {
        const field = form.elements.namedItem(key);

        if (field && !field.disabled) {
            updates[key] = field.value.trim() || null;
        }
    });

    for (const key of [
        'contact_number',
        'whatsapp_number',
        'emergency_number'
    ]) {
        if (
            updates[key] &&
            !/^\d{10}$/.test(updates[key])
        ) {
            showMessage(
                $('#profileMessage'),
                'Phone numbers must contain exactly 10 digits.',
                'error'
            );
            return;
        }
    }

    if (
        updates.profession === 'School' &&
        (!updates.school_name || !updates.school_year)
    ) {
        showMessage(
            $('#profileMessage'),
            'Enter your school name and school year.',
            'error'
        );
        return;
    }

    if (
        updates.profession === 'College' &&
        (!updates.college_name || !updates.college_year)
    ) {
        showMessage(
            $('#profileMessage'),
            'Enter your college name and college year.',
            'error'
        );
        return;
    }

    if (
        updates.profession === 'Work' &&
        !updates.work_role
    ) {
        showMessage(
            $('#profileMessage'),
            'Enter your work role.',
            'error'
        );
        return;
    }

    if (
        updates.profession === 'Others' &&
        !updates.other_profession
    ) {
        showMessage(
            $('#profileMessage'),
            'Enter your profession.',
            'error'
        );
        return;
    }

    if (!button) return;

    button.disabled = true;
    button.textContent = 'Saving...';

    try {
        const {
            data,
            error
        } = await supabase
            .from('registrations')
            .update(updates)
            .eq('user_id', currentUser.id)
            .select('*')
            .single();

        if (error) throw error;

        currentProfile = data;

        renderProfile(data);
        updateVerificationUI(data);

        if ($('#profileForm')) {
            $('#profileForm').hidden = true;
        }

        if ($('#profileDetails')) {
            $('#profileDetails').hidden = false;
        }

        if ($('#editProfileButton')) {
            $('#editProfileButton').hidden = false;
        }

        showMessage(
            $('#profileMessage'),
            'Your profile has been updated.',
            'success'
        );

    } catch (error) {
        console.error('Profile update error:', error);

        showMessage(
            $('#profileMessage'),
            error.message ||
            'Could not save your profile. Please try again.',
            'error'
        );

    } finally {
        button.disabled = false;
        button.textContent = 'Save changes';
    }
});


// ==========================================
// CHANGE PASSWORD
// ==========================================

$('#passwordForm')?.addEventListener('submit', async event => {
    event.preventDefault();

    const form = event.currentTarget;

    const password = form.elements.new_password.value;
    const confirm = form.elements.confirm_password.value;

    if (password.length < 8) {
        showMessage(
            $('#passwordMessage'),
            'Password must contain at least 8 characters.',
            'error'
        );
        return;
    }

    if (password !== confirm) {
        showMessage(
            $('#passwordMessage'),
            'The passwords do not match.',
            'error'
        );
        return;
    }

    const button = $('#changePasswordButton');

    if (!button) return;

    button.disabled = true;
    button.textContent = 'Updating...';

    try {
        const { error } = await supabase.auth.updateUser({
            password
        });

        if (error) throw error;

        form.reset();

        showMessage(
            $('#passwordMessage'),
            'Password updated successfully.',
            'success'
        );

    } catch (error) {
        showMessage(
            $('#passwordMessage'),
            error.message,
            'error'
        );

    } finally {
        button.disabled = false;
        button.textContent = 'Update password';
    }
});


// ==========================================
// LOGOUT
// ==========================================

$('#logoutButton')?.addEventListener('click', async () => {
    const button = $('#logoutButton');

    button.disabled = true;

    try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        window.location.replace('login.html');

    } catch (error) {
        button.disabled = false;

        alert(`Could not log out: ${error.message}`);
    }
});


// ==========================================
// CURRENT YEAR
// ==========================================

const currentYear = $('#currentYear');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

initializeDashboardNavigation();

loadDashboard().catch(error => {
    console.error('Dashboard load error:', error);

    const content = $('#profileDetails');

    if (content) {
        content.textContent =
            error.message ||
            'Unable to load your dashboard. Please sign in again.';

        content.className = 'loading-text';
    }
});
