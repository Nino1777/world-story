 document.addEventListener("DOMContentLoaded", () => {
            const burgerBtn = document.getElementById("burgerBtn");
            const closeBtn = document.getElementById("closeBtn");
            const navMenu = document.getElementById("navMenu");
            const navOverlay = document.getElementById("navOverlay");
            const navLinks = document.querySelectorAll(".nav-link");

            function openMenu() {
                if (navMenu && navOverlay) {
                    navMenu.classList.add("active");
                    navOverlay.classList.add("active");
                    document.body.style.overflow = "hidden";
                }
            }

            function closeMenu() {
                if (navMenu && navOverlay) {
                    navMenu.classList.remove("active");
                    navOverlay.classList.remove("active");
                    document.body.style.overflow = "auto";
                }
            }

            if (burgerBtn) burgerBtn.addEventListener("click", openMenu);
            if (closeBtn) closeBtn.addEventListener("click", closeMenu);
            if (navOverlay) navOverlay.addEventListener("click", closeMenu);

            navLinks.forEach(link => {
                link.addEventListener("click", closeMenu);
            });
        });