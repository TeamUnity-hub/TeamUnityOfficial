
/*
=====================================================
 TEAM UNITY - MAIN JAVASCRIPT
 COMPLETE WEBSITE FUNCTIONALITY
=====================================================
*/


// =====================================================
// DOM INITIALIZATION
// =====================================================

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

                slide.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });

            if (dotsContainer) {

                dotsContainer.querySelectorAll(".dot").forEach((dot, i) => {

                    dot.classList.toggle(
                        "active",
                        i === currentSlide
                    );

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

            console.log(
                "TEAM UNITY: Selected year:",
                tab.dataset.year
            );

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
    // ANNOUNCEMENT + THANK YOU POPUPS
    // ==========================================

    initAnnouncementPopups();

});


// =====================================================
// SUPABASE PROFILE PHOTO CONFIGURATION
// =====================================================

async function initializeIndexProfilePhoto() {

    const photo = document.getElementById("indexProfilePhoto");

    const defaultIcon = document.getElementById(
        "indexDefaultProfileIcon"
    );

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

            console.error(
                "TEAM UNITY: Supabase library not loaded."
            );

            return;

        }


        const SUPABASE_URL =
            "https://ffegqcsfisybpozknigr.supabase.co";


        const SUPABASE_ANON_KEY =
            "sb_publishable_H-4gXUeQfeoGgGJ3NUUFRg_lc3mPVlI";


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


        const {
            data: { user },
            error: userError
        } = await supabase.auth.getUser();


        if (userError || !user) {

            showDefault();

            console.log(
                "TEAM UNITY: No authenticated profile photo."
            );

            return;

        }


        const path = user.user_metadata?.profile_photo_path;


        if (!path) {

            showDefault();

            console.log(
                "TEAM UNITY: User has no profile photo."
            );

            return;

        }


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
// TEAM UNITY - ANNOUNCEMENT + THANK YOU POPUPS
// INFINITE ANNOUNCEMENT LOOP
// THANKS POPUP AFTER MANUAL CLOSE
// =====================================================

function initAnnouncementPopups() {


    // ==========================================
    // ANNOUNCEMENT IMAGE LIST
    // ==========================================

    const ANNOUNCEMENTS = [

        "src/announcement-1.jpeg",
        "src/announcement-2.jpeg",
        "src/announcement-3.jpeg",

        // Add more images below:

        // "src/announcement-2.png",
        // "src/announcement-3.png",
        // "src/announcement-4.jpeg",

    ];


    // ==========================================
    // SETTINGS
    // ==========================================

    const SLIDE_DURATION = 15000;


    // ==========================================
    // ANNOUNCEMENT HTML ELEMENTS
    // ==========================================

    const overlay = document.getElementById(
        "announcementOverlay"
    );

    const image = document.getElementById(
        "announcementImage"
    );

    const closeButton = document.getElementById(
        "closeAnnouncement"
    );


    // ==========================================
    // THANK YOU HTML ELEMENTS
    // ==========================================

    const thanksOverlay = document.getElementById(
        "thanksOverlay"
    );

    const thanksImage = document.getElementById(
        "thanksImage"
    );

    const closeThanks = document.getElementById(
        "closeThanks"
    );


    // ==========================================
    // VALIDATION
    // ==========================================

    if (!overlay || !image || !closeButton) {

        console.warn(
            "TEAM UNITY: Announcement HTML elements missing."
        );

        return;

    }

    if (!thanksOverlay || !thanksImage || !closeThanks) {

        console.warn(
            "TEAM UNITY: Thank you popup HTML elements missing."
        );

    }


    // ==========================================
    // STATE
    // ==========================================

    let currentIndex = 0;

    let slideTimer = null;

    let announcementsClosed = false;


    // ==========================================
    // SHOW THANK YOU POPUP
    // ==========================================

    function showThanksPopup() {

        if (!thanksOverlay || !thanksImage || !closeThanks) {

            document.body.style.overflow = "";

            return;

        }

        // Load thanks image.

        thanksImage.src = "src/thanks.png";


        // Show second popup.

        thanksOverlay.classList.add("active");

        document.body.style.overflow = "hidden";


        console.log(
            "TEAM UNITY: Thank you popup displayed."
        );

    }


    // ==========================================
    // CLOSE THANK YOU POPUP
    // ==========================================

    function closeThanksPopup() {

        if (!thanksOverlay) return;

        thanksOverlay.classList.remove("active");

        document.body.style.overflow = "";


        console.log(
            "TEAM UNITY: Thank you popup closed."
        );

    }


    // ==========================================
    // CLOSE ANNOUNCEMENT AND SHOW THANKS
    // ==========================================

    function closeAnnouncements() {

        if (announcementsClosed) return;

        announcementsClosed = true;


        // Stop automatic slider.

        clearTimeout(slideTimer);

        slideTimer = null;


        // Hide announcement popup.

        overlay.classList.remove("active");

        image.removeAttribute("src");


        console.log(
            "TEAM UNITY: Announcements manually closed."
        );


        // Show second popup.

        showThanksPopup();

    }


    // ==========================================
    // SHOW ANNOUNCEMENT
    // ==========================================

    function showAnnouncement(index) {

        if (
            announcementsClosed ||
            ANNOUNCEMENTS.length === 0
        ) return;


        clearTimeout(slideTimer);


        // Infinite loop.

        currentIndex = index % ANNOUNCEMENTS.length;


        // Load image.

        image.src = ANNOUNCEMENTS[currentIndex];


        // Show announcement.

        overlay.classList.add("active");

        document.body.style.overflow = "hidden";


        console.log(
            "TEAM UNITY: Showing announcement",
            currentIndex + 1,
            "of",
            ANNOUNCEMENTS.length
        );


        // Automatically show next image.

        slideTimer = setTimeout(() => {

            showAnnouncement(currentIndex + 1);

        }, SLIDE_DURATION);

    }


    // ==========================================
    // FIRST POPUP CLOSE BUTTON
    // ==========================================

    closeButton.addEventListener("click", () => {

        closeAnnouncements();

    });


    // ==========================================
    // SECOND POPUP CLOSE BUTTON
    // ==========================================

    if (closeThanks) {

        closeThanks.addEventListener("click", () => {

            closeThanksPopup();

        });

    }


    // ==========================================
    // THANKS POPUP BACKDROP CLOSE
    // ==========================================

    if (thanksOverlay) {

        thanksOverlay.addEventListener("click", event => {

            if (event.target === thanksOverlay) {

                closeThanksPopup();

            }

        });

    }


    // ==========================================
    // ESCAPE KEY SUPPORT
    // ==========================================

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;


        // First popup closes and opens thanks popup.

        if (overlay.classList.contains("active")) {

            closeAnnouncements();

            return;

        }


        // Second popup closes normally.

        if (
            thanksOverlay &&
            thanksOverlay.classList.contains("active")
        ) {

            closeThanksPopup();

        }

    });


    // ==========================================
    // START ANNOUNCEMENTS
    // ==========================================

    if (ANNOUNCEMENTS.length > 0) {

        showAnnouncement(0);

    } else {

        console.log(
            "TEAM UNITY: No announcements configured."
        );

    }

}
