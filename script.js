/* =========================
LOADER
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
    }, 1200);

});


/* =========================
MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});


/* =========================
COUNTDOWN
========================= */

// Birthday date
// 19 August 2026

const birthday = new Date("August 19, 2026 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthday - now;

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================
FLOATING HEARTS
========================= */

const heartsContainer =
    document.getElementById("heartsContainer");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML =
        Math.random() > 0.5 ? "♥" : "❤";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 15 + 10 + "px";

    const duration =
        Math.random() * 6 + 6;

    heart.style.animationDuration =
        duration + "s";

    heartsContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}

setInterval(createHeart, 700);


/* =========================
SURPRISE POPUP
========================= */

const surpriseBtn =
    document.getElementById("surpriseBtn");

const popup =
    document.getElementById("popup");

const closePopup =
    document.getElementById("closePopup");

surpriseBtn.addEventListener("click", () => {

    popup.classList.add("active");

    createConfetti();

});

closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.classList.remove("active");

    }

});


/* =========================
CONFETTI
========================= */

function createConfetti() {

    const symbols = [
        "❤️",
        "💗",
        "💕",
        "✨",
        "🌹",
        "💖",
        "🎉"
    ];


    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize =
            Math.random() * 20 + 10 + "px";

        confetti.style.zIndex = "2000";

        confetti.style.pointerEvents = "none";


        document.body.appendChild(confetti);


        const duration =
            Math.random() * 3 + 2;


        confetti.animate(

            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],

            {
                duration: duration * 1000,
                easing: "cubic-bezier(.2,.7,.3,1)"
            }

        );


        setTimeout(() => {

            confetti.remove();

        }, duration * 1000);

    }

}


/* =========================
SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(
        ".special-card, .reason, .gallery-item, .letter-card"
    );


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});


/* =========================
BIRTHDAY VIDEO
========================= */

const birthdayVideo =
    document.getElementById("birthdayVideo");

const videoPlay =
    document.querySelector(".video-play");


birthdayVideo.addEventListener("click", () => {

    if (birthdayVideo.paused) {

        birthdayVideo.play();

        videoPlay.style.display = "none";

    } else {

        birthdayVideo.pause();

        videoPlay.style.display = "flex";

    }

});


/* =====================================
MESSAGE PHONE
VIDEO + SONG
===================================== */

const messageSection =
    document.querySelector(".message-phone-section");

const messageVideo =
    document.getElementById("messageVideo");

const messagePlay =
    document.getElementById("messagePlay");

const birthdaySong =
    document.getElementById("birthdaySong");


/* =====================================
MESSAGE PHONE SCROLL
===================================== */

if (messageSection && messageVideo) {

    const messageObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        /* Phone animation */
                        messageSection.classList.add("show");


                        /* =====================
                           VIDEO START
                        ===================== */

                        messageVideo.currentTime = 0;

                        messageVideo.play().catch(() => {

                            console.log(
                                "Video autoplay blocked"
                            );

                        });


                        /* =====================
                           SONG START
                        ===================== */

                        if (birthdaySong) {

                            birthdaySong.currentTime = 0;

                            birthdaySong.volume = 0.4;

                            birthdaySong.play().catch(() => {

                                console.log(
                                    "Song autoplay blocked"
                                );

                            });

                        }

                    } else {

                        /* =====================
                           MESSAGE SECTOR SE
                           BAHAR NIKALNE PAR
                        ===================== */

                        messageVideo.pause();


                        if (birthdaySong) {

                            birthdaySong.pause();

                            birthdaySong.currentTime = 0;

                        }

                    }

                });

            },

            {
                threshold: 0.35
            }

        );


    messageObserver.observe(messageSection);

}


/* =====================================
VIDEO CLICK
===================================== */

if (messageVideo && messagePlay) {

    messagePlay.addEventListener("click", () => {

        messageVideo.muted = false;

        messageVideo.volume = 1;

        messageVideo.play();


        if (birthdaySong) {

            birthdaySong.volume = 0.4;

            birthdaySong.play();

        }


        messagePlay.style.opacity = "0";


        setTimeout(() => {

            messagePlay.style.display = "none";

        }, 300);

    });


    messageVideo.addEventListener("click", () => {

        if (!messageVideo.paused) {

            messageVideo.pause();


            if (birthdaySong) {

                birthdaySong.pause();

            }


            messagePlay.style.display = "flex";

            messagePlay.style.opacity = "1";

        } else {

            messageVideo.muted = false;

            messageVideo.play();


            if (birthdaySong) {

                birthdaySong.play();

            }


            messagePlay.style.display = "none";

        }

    });


    /* =============================
       VIDEO END
    ============================= */

    messageVideo.addEventListener("ended", () => {

        if (birthdaySong) {

            birthdaySong.pause();

            birthdaySong.currentTime = 0;

        }


        messagePlay.style.display = "flex";

        messagePlay.style.opacity = "1";

    });

}