/* =========================================================
   INFINITY CELL
   JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       HEADER AO ROLAR
    ===================================================== */

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();



    /* =====================================================
       MENU MOBILE
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");
            document.body.classList.toggle("menu-open");

            const icon = menuToggle.querySelector("i");

            if (!icon) return;

            if (mobileMenu.classList.contains("active")) {

                icon.className = "ri-close-line";

            } else {

                icon.className = "ri-menu-3-line";

            }

        });


        /* Fechar ao clicar em qualquer link */

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                document.body.classList.remove("menu-open");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.className = "ri-menu-3-line";
                }

            });

        });

    }



    /* =====================================================
       SCROLL SUAVE
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });



    /* =====================================================
       ANIMAÇÃO REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".service-card, " +
        ".about-visual, " +
        ".about-content, " +
        ".accessory-item, " +
        ".location-content, " +
        ".location-map, " +
        ".cta-box"
    );


    revealElements.forEach(element => {
        element.classList.add("reveal");
    });


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });



    /* =====================================================
       ANIMAÇÃO ESCALONADA DOS SERVIÇOS
    ===================================================== */

    const serviceCards =
        document.querySelectorAll(".service-card");

    serviceCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 70}ms`;

    });



    /* =====================================================
       EFEITO 3D NOS CARDS
    ===================================================== */

    const cards = document.querySelectorAll(
        ".service-card, .accessory-item"
    );


    cards.forEach(card => {

        card.addEventListener("mousemove", event => {

            if (window.innerWidth <= 800) return;

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 5;

            const rotateX =
                ((y / rect.height) - 0.5) * -5;

            card.style.transform =
                `perspective(800px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });



    /* =====================================================
       EFEITO PARALLAX DO CELULAR
    ===================================================== */

    const device =
        document.querySelector(".hero-device");

    if (device && window.innerWidth > 900) {

        document.addEventListener("mousemove", event => {

            const x =
                (window.innerWidth / 2 - event.clientX) / 70;

            const y =
                (window.innerHeight / 2 - event.clientY) / 70;

            device.style.transform =
                `translate(${x}px, ${y}px)`;

        });

    }



    /* =====================================================
       BOTÃO VOLTAR AO TOPO
    ===================================================== */

    const backTop =
        document.querySelector(".back-top");


    if (backTop) {

        function updateBackTop() {

            if (window.scrollY > 600) {

                backTop.classList.add("visible");

            } else {

                backTop.classList.remove("visible");

            }

        }


        window.addEventListener(
            "scroll",
            updateBackTop
        );


        backTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });


        updateBackTop();

    }



    /* =====================================================
       FECHAR MENU AO REDIMENSIONAR
    ===================================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 800) {

            if (mobileMenu) {
                mobileMenu.classList.remove("active");
            }

            document.body.classList.remove("menu-open");

            if (menuToggle) {

                const icon =
                    menuToggle.querySelector("i");

                if (icon) {
                    icon.className =
                        "ri-menu-3-line";
                }

            }

        }

    });



    /* =====================================================
       LINK ATIVO NO MENU
    ===================================================== */

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll(
            ".navigation a"
        );


    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition =
            window.scrollY + 180;


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition <
                    sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (
                href === `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();



    /* =====================================================
       EFEITO DE MOVIMENTO NOS CARDS FLUTUANTES
    ===================================================== */

    const floatingCards =
        document.querySelectorAll(
            ".floating-card"
        );


    if (floatingCards.length) {

        document.addEventListener(
            "mousemove",
            event => {

                if (window.innerWidth <= 900) return;

                const mouseX =
                    event.clientX /
                    window.innerWidth -
                    0.5;

                const mouseY =
                    event.clientY /
                    window.innerHeight -
                    0.5;


                floatingCards.forEach(
                    (card, index) => {

                        const intensity =
                            index === 0
                                ? 12
                                : -10;

                        const moveX =
                            mouseX * intensity;

                        const moveY =
                            mouseY * intensity;

                        card.style.marginLeft =
                            `${moveX}px`;

                        card.style.marginTop =
                            `${moveY}px`;

                    }
                );

            }
        );

    }



    /* =====================================================
       PROTEÇÃO DE IMAGENS
    ===================================================== */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            img.classList.add("image-error");

            console.warn(
                `Imagem não encontrada: ${img.src}`
            );

        });

    });



    /* =====================================================
       ESC PARA FECHAR MENU
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") return;

        if (
            mobileMenu &&
            mobileMenu.classList.contains("active")
        ) {

            mobileMenu.classList.remove("active");

            document.body.classList.remove("menu-open");

            if (menuToggle) {

                const icon =
                    menuToggle.querySelector("i");

                if (icon) {
                    icon.className =
                        "ri-menu-3-line";
                }

            }

        }

    });



    /* =====================================================
       LOG
    ===================================================== */

    console.log(
        "%c Infinity Cell ",
        "background:#d8a52b;color:#000;padding:8px 14px;border-radius:6px;font-weight:bold;"
    );

    console.log(
        "Site carregado com sucesso."
    );

});