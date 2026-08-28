/* =========================================================
   ECOVUS PROJECTS & CONSTRUCTION
   MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       PRELOADER
       ===================================================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", function () {

        setTimeout(function () {

            if (preloader) {
                preloader.classList.add("hide");
            }

            document.body.classList.remove("loading");

        }, 700);

    });


    /* =====================================================
       MOBILE MENU
       ===================================================== */

    const mobileMenu = document.getElementById("mobileMenu");
    const navigation = document.getElementById("navigation");

    if (mobileMenu && navigation) {

        mobileMenu.addEventListener("click", function () {

            mobileMenu.classList.toggle("active");

            navigation.classList.toggle("active");

            document.body.classList.toggle("menu-open");

        });


        /* Close menu when link is clicked */

        const navLinks = navigation.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("active");

                navigation.classList.remove("active");

                document.body.classList.remove("menu-open");

            });

        });

    }


    /* =====================================================
       STICKY HEADER
       ===================================================== */

    const header = document.getElementById("header");

    function handleHeader() {

        if (!header) return;

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleHeader);

    handleHeader();


    /* =====================================================
       BACK TO TOP
       ===================================================== */

    const backToTop = document.getElementById("backToTop");

    function handleBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", handleBackToTop);

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================================
       PREVENT BODY SCROLL WHEN MOBILE MENU IS OPEN
       ===================================================== */

    const style = document.createElement("style");

    style.innerHTML = `

        body.menu-open {
            overflow: hidden;
        }

    `;

    document.head.appendChild(style);


    /* =====================================================
       ACTIVE NAVIGATION PAGE
       ===================================================== */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const links =
        document.querySelectorAll(".navigation a");

    links.forEach(function (link) {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            links.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        }

    });

});