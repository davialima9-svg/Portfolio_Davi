

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ANIMAÇÃO AO APARECER
    ========================= */

    const sections = document.querySelectorAll(
        ".video-section, .quote-section, .ending"
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );


    sections.forEach((section) => {

        section.style.opacity = "0";

        section.style.transform = "translateY(40px)";

        section.style.transition =
            "opacity .8s ease, transform .8s ease";

        observer.observe(section);

    });


    /* =========================
       VÍDEO
    ========================= */

    const video = document.getElementById("yearVideo");

    if (video) {

        video.addEventListener("play", () => {

            document.body.classList.add("video-playing");

        });

        video.addEventListener("pause", () => {

            document.body.classList.remove("video-playing");

        });

    }

});

