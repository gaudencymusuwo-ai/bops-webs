/* =========================================================
   ECOVUS PROJECTS & CONSTRUCTION
   ANIMATION SYSTEM
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       SCROLL REVEAL
       ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("active");

        });

    }


    /* =====================================================
       SERVICE CARD STAGGER
       ===================================================== */

    const serviceCards =
        document.querySelectorAll(".service-card");

    serviceCards.forEach(function (card, index) {

        card.style.transitionDelay =
            `${index * 70}ms`;

    });


    /* =====================================================
       FEATURE CARD STAGGER
       ===================================================== */

    const featureCards =
        document.querySelectorAll(".feature-box");

    featureCards.forEach(function (card, index) {

        card.style.transitionDelay =
            `${index * 100}ms`;

    });


    /* =====================================================
       PARALLAX HERO EFFECT
       ===================================================== */

    const hero =
        document.querySelector(".hero");

    if (hero && window.innerWidth > 900) {

        window.addEventListener("scroll", function () {

            const scrollPosition =
                window.scrollY;

            if (scrollPosition < 800) {

                hero.style.backgroundPosition =
                    `center ${50 + scrollPosition * 0.025}%`;

            }

        });

    }


    /* =====================================================
       MOUSE MOVEMENT EFFECT
       ===================================================== */

    const heroCard =
        document.querySelector(".hero-stat-card");

    if (heroCard && window.innerWidth > 900) {

        document.addEventListener("mousemove", function (event) {

            const x =
                (window.innerWidth / 2 - event.clientX) / 70;

            const y =
                (window.innerHeight / 2 - event.clientY) / 70;

            heroCard.style.transform =
                `translate(${x}px, ${y}px)`;

        });

    }

});