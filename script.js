// =========================================
// PADAM PATHAK - PORTFOLIO JAVASCRIPT
// =========================================


// =========================================
// 1. DARK / LIGHT MODE
// =========================================

const themeButton = document.getElementById("theme-toggle");


// Get previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme when page loads
if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}


// =========================================
// 2. THEME ICON
// =========================================

function updateThemeIcon() {

    if (!themeButton) return;


    if (document.body.classList.contains("dark-mode")) {

        themeButton.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        themeButton.innerHTML =
            '<i class="fas fa-moon"></i>';

    }

}


// Set correct icon when page loads
updateThemeIcon();


// =========================================
// 3. THEME BUTTON
// =========================================

if (themeButton) {

    themeButton.addEventListener("click", function () {

        // Toggle dark mode
        document.body.classList.toggle("dark-mode");


        // Check current mode
        const isDarkMode =
            document.body.classList.contains("dark-mode");


        // Save theme
        if (isDarkMode) {

            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

        } else {

            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

        }


        // Update icon
        updateThemeIcon();

    });

}



// =========================================
// 4. MOBILE MENU
// =========================================

const menuButton =
    document.getElementById("menu-btn");

const navigationLinks =
    document.querySelector(".nav-links");


// Open / close mobile menu

if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", function () {

        navigationLinks.classList.toggle("show");


        // Change menu icon

        if (
            navigationLinks.classList.contains("show")
        ) {

            menuButton.innerHTML =
                '<i class="fas fa-xmark"></i>';

        } else {

            menuButton.innerHTML =
                '<i class="fas fa-bars"></i>';

        }

    });

}



// =========================================
// 5. CLOSE MOBILE MENU AFTER LINK CLICK
// =========================================

const navLinks =
    document.querySelectorAll(".nav-links a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navigationLinks) {

            navigationLinks.classList.remove("show");

        }


        if (menuButton) {

            menuButton.innerHTML =
                '<i class="fas fa-bars"></i>';

        }

    });

});



// =========================================
// 6. ACTIVE NAVIGATION LINK
// =========================================

const currentPage =
    window.location.pathname.split("/").pop();


navLinks.forEach(function (link) {

    const linkPage =
        link.getAttribute("href");


    // If current page matches link
    if (linkPage === currentPage) {

        link.classList.add("active");

    }

});



// =========================================
// 7. NAVBAR SCROLL EFFECT
// =========================================

const header =
    document.querySelector(".header");


window.addEventListener("scroll", function () {

    if (!header) return;


    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 20px rgba(0, 0, 0, 0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});



// =========================================
// 8. CONSOLE MESSAGE
// =========================================

console.log(
    "Padam Pathak Portfolio loaded successfully!"
);