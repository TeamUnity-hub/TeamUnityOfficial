
document.addEventListener("DOMContentLoaded", () => {

    console.log("TEAM UNITY: Main JS loaded.");

    // ==========================================
    // MOBILE MENU
    // ==========================================

    const menuBtn = document.getElementById("menuBtn");
    const mobileNav = document.getElementById("mobileNav");

    if (menuBtn && mobileNav) {

        menuBtn.addEventListener("click", () => {

            mobileNav.classList.toggle("active");

            const isOpen = mobileNav.classList.contains("active");

            menuBtn.setAttribute("aria-expanded", String(isOpen));

        });

        mobileNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileNav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", event => {

            if (
                !menuBtn.contains(event.target) &&
                !mobileNav.contains(event.target)
            ) {

                mobileNav.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");

            }
        });

    }

    // ==========================================
    // HERO SLIDER
    // ==========================================

    const heroSlides = document.getElementById("heroSlides");
    const prevSlide = document.getElementById("prevSlide");
    const nextSlide = document.getElementById("nextSlide");
    const dotsContainer = document.getElementById("dots");

    if (heroSlides) {

        const slides = heroSlides.querySelectorAll(".hero-slide");

        let currentSlide = 0;
        let slideInterval = null;

        function showSlide(index) {

            if (!slides.length) return;

            if (index >= slides.length) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = slides.length - 1;
            } else {
                currentSlide = index;
            }

            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === currentSlide);
            });

            if (dotsContainer) {

                dotsContainer.querySelectorAll(".dot").forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentSlide);
                });

            }

        }

        function startSlider() {

            if (slides.length <= 1) return;

            clearInterval(slideInterval);

            slideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);

        }

        function restartSlider() {
            clearInterval(slideInterval);
            startSlider();
        }

        nextSlide?.addEventListener("click", event => {

            event.preventDefault();
            showSlide(currentSlide + 1);
            restartSlider();

        });

        prevSlide?.addEventListener("click", event => {

            event.preventDefault();
            showSlide(currentSlide - 1);
            restartSlider();

        });

        dotsContainer?.querySelectorAll(".dot").forEach((dot, index) => {

            dot.addEventListener("click", event => {

                event.preventDefault();
                showSlide(index);
                restartSlider();

            });

        });

        showSlide(0);
        startSlider();

    }

    // ==========================================
    // YEAR TABS
    // ==========================================

    document.querySelectorAll(".year-tab").forEach(tab => {

        tab.addEventListener("click", () => {

            document.querySelectorAll(".year-tab").forEach(item => {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            console.log("TEAM UNITY: Selected year:", tab.dataset.year);

        });

    });

    // ==========================================
    // PROFILE PHOTO
    // ==========================================

    initializeIndexProfilePhoto();

    // ==========================================
    // LOGIN POPUP
    // ==========================================

    initLoginPopup();

    // ==========================================
    // TRAINER REGISTRATION POPUP
    // ==========================================

    initTrainerPopup();

    
    // ==========================================
    // ANNOUNCEMENT POPUP SYSTEM
    // ==========================================
    
    initAnnouncementPopups();

});


// =====================================================
// SUPABASE PROFILE PHOTO CONFIGURATION
// =====================================================

async function initializeIndexProfilePhoto() {

    const photo = document.getElementById("indexProfilePhoto");
    const defaultIcon = document.getElementById("indexDefaultProfileIcon");

    if (!photo || !defaultIcon) return;

    function showDefault() {

        photo.removeAttribute("src");
        photo.hidden = true;
        defaultIcon.hidden = false;

    }

    function showPhoto(url) {

        photo.onload = () => {
            photo.hidden = false;
            defaultIcon.hidden = true;
        };

        photo.onerror = () => {
            showDefault();
        };

        photo.src = url;

    }

    showDefault();

    try {

        if (!window.supabase || !window.supabase.createClient) {

            console.error("TEAM UNITY: Supabase library not loaded.");
            return;

        }

        const SUPABASE_URL =
            "https://ffegqcsfisybpozknigr.supabase.co";

        const SUPABASE_ANON_KEY =
            "sb_publishable_H-4gXUeQfeoGgGJ3NUUFRg_lc3mPVlI";

        // Same authentication storage as dashboard.

        const authStorage = {

            getItem: async key =>
                localStorage.getItem(key) ??
                sessionStorage.getItem(key),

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

        const supabase = window.supabase.createClient(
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

        // Retrieve authenticated user.

        const {
            data: { user },
            error: userError
        } = await supabase.auth.getUser();

        if (userError || !user) {

            showDefault();

            console.log("TEAM UNITY: No authenticated profile photo.");
            return;

        }

        const path = user.user_metadata?.profile_photo_path;

        if (!path) {

            showDefault();

            console.log("TEAM UNITY: User has no profile photo.");
            return;

        }

        // Generate signed URL from private bucket.

        const {
            data,
            error
        } = await supabase.storage
            .from("profile-photos")
            .createSignedUrl(path, 60 * 60);

        if (error || !data?.signedUrl) {

            console.error(
                "TEAM UNITY: Profile photo loading failed:",
                error?.message
            );

            showDefault();
            return;

        }

        showPhoto(data.signedUrl);

        console.log("TEAM UNITY: Profile photo loaded.");

        // Listen for authentication changes.

        supabase.auth.onAuthStateChange(async (event, session) => {

            if (event === "SIGNED_OUT" || !session?.user) {

                showDefault();
                return;

            }

            if (
                event === "USER_UPDATED" ||
                event === "SIGNED_IN" ||
                event === "TOKEN_REFRESHED"
            ) {

                const updatedPath =
                    session.user.user_metadata?.profile_photo_path;

                if (!updatedPath) {

                    showDefault();
                    return;

                }

                const {
                    data: refreshedPhoto,
                    error: refreshError
                } = await supabase.storage
                    .from("profile-photos")
                    .createSignedUrl(updatedPath, 60 * 60);

                if (refreshError || !refreshedPhoto?.signedUrl) {

                    showDefault();
                    return;

                }

                showPhoto(refreshedPhoto.signedUrl);

            }

        });

    } catch (error) {

        console.error(
            "TEAM UNITY: Profile photo initialization error:",
            error
        );

        showDefault();

    }

}


// =====================================================
// LOGIN POPUP
// =====================================================

function initLoginPopup() {

    const loginButtons = document.querySelectorAll("[data-login]");
    const loginOverlay = document.getElementById("loginOverlay");
    const closeLogin = document.getElementById("closeLogin");
    const loginFrame = document.getElementById("loginFrame");

    if (
        !loginButtons.length ||
        !loginOverlay ||
        !closeLogin ||
        !loginFrame
    ) return;

    function isLoggedIn() {

        return (
            localStorage.getItem("teamUnityLoggedIn") === "true" &&
            localStorage.getItem("currentUser") !== null
        );

    }

    function openPopup() {

        loginOverlay.classList.add("active");
        document.body.style.overflow = "hidden";

        loginFrame.src = isLoggedIn()
            ? "dashboard.html"
            : "login.html";

    }

    function closePopup() {

        loginOverlay.classList.remove("active");
        document.body.style.overflow = "";

    }

    loginButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();
            openPopup();

        });

    });

    closeLogin.addEventListener("click", closePopup);

    loginOverlay.addEventListener("click", event => {

        if (event.target === loginOverlay) {
            closePopup();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            loginOverlay.classList.contains("active")
        ) {
            closePopup();
        }

    });

    window.addEventListener("message", event => {

        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "TEAM_UNITY_LOGOUT") {

            loginFrame.src = "login.html";
            return;

        }

        if (event.data?.type !== "TEAM_UNITY_AUTH_SUCCESS") return;

        const destination =
            event.data.destination || "dashboard.html";

        loginOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
        loginFrame.src = destination;

    });

}


// =====================================================
// TRAINER REGISTRATION POPUP
// =====================================================

function initTrainerPopup() {

    const trainerButtons = document.querySelectorAll("[data-trainer]");
    const trainerOverlay = document.getElementById("trainerOverlay");
    const closeTrainer = document.getElementById("closeTrainer");
    const trainerFrame = document.getElementById("trainerFrame");

    if (
        !trainerButtons.length ||
        !trainerOverlay ||
        !closeTrainer ||
        !trainerFrame
    ) return;

    function openTrainerPopup() {

        trainerOverlay.classList.add("active");
        document.body.style.overflow = "hidden";

        trainerFrame.src = "trainer-registeration.html";

    }

    function closeTrainerPopup() {

        trainerOverlay.classList.remove("active");
        document.body.style.overflow = "";

        trainerFrame.src = "";

    }

    trainerButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            openTrainerPopup();

        });

    });

    closeTrainer.addEventListener("click", closeTrainerPopup);

    trainerOverlay.addEventListener("click", event => {

        if (event.target === trainerOverlay) {
            closeTrainerPopup();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            trainerOverlay.classList.contains("active")
        ) {

            closeTrainerPopup();

        }

    });

    window.addEventListener("message", event => {

        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "TEAM_UNITY_TRAINER_SUBMITTED") {

            closeTrainerPopup();

        }

        if (event.data?.type === "TEAM_UNITY_TRAINER_AUTH_SUCCESS") {

            closeTrainerPopup();

            window.location.href =
                event.data.destination || "dashboard.html";

        }

    });

}

// =====================================================
// TEAM UNITY - SEQUENTIAL ANNOUNCEMENT POPUPS
// =====================================================

function initAnnouncementPopups() {

    const overlay =
        document.getElementById("announcementOverlay");

    const popup1 =
        document.getElementById("announcementPopup1");

    const popup2 =
        document.getElementById("announcementPopup2");

    const close1 =
        document.getElementById("closeAnnouncement1");

    const close2 =
        document.getElementById("closeAnnouncement2");


    // Check required elements

    if (
        !overlay ||
        !popup1 ||
        !popup2 ||
        !close1 ||
        !close2
    ) {
        console.warn(
            "TEAM UNITY: Announcement popup elements missing."
        );

        return;
    }


    // SHOW FIRST POPUP

    function showFirstPopup() {

        popup1.hidden = false;
        popup2.hidden = true;

        overlay.classList.add("active");

    }


    // SHOW SECOND POPUP

    function showSecondPopup() {

        popup1.hidden = true;
        popup2.hidden = false;

        overlay.classList.add("active");

    }


    // CLOSE ALL POPUPS

    function closeAllPopups() {

        overlay.classList.remove("active");

        popup1.hidden = false;
        popup2.hidden = true;

    }


    // FIRST CLOSE BUTTON
    // Closing first opens second.

    close1.addEventListener("click", () => {

        showSecondPopup();

    });


    // SECOND CLOSE BUTTON
    // Closing second ends the popup sequence.

    close2.addEventListener("click", () => {

        closeAllPopups();

    });


    // ESCAPE KEY SUPPORT

    document.addEventListener("keydown", event => {

        if (!overlay.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {

            if (!popup1.hidden) {

                showSecondPopup();

            } else {

                closeAllPopups();

            }

        }

    });


    // START POPUP SEQUENCE WHEN PAGE LOADS

    showFirstPopup();

    console.log(
        "TEAM UNITY: Announcement popup sequence initialized."
    );

}
