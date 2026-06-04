document.addEventListener("DOMContentLoaded", () => {

    /* ========================= */
    /* ANIMACIONES INDEX */
    /* ========================= */

    const c1 = document.querySelector(".c1");
    const c2 = document.querySelector(".c2");
    const c3 = document.querySelector(".c3");
    const c4 = document.querySelector(".c4");

    if (c1) c1.style.animation = "float1 4s ease-in-out infinite";
    if (c2) c2.style.animation = "float2 4.5s ease-in-out infinite";
    if (c3) c3.style.animation = "float3 4s ease-in-out infinite";
    if (c4) c4.style.animation = "float4 5s ease-in-out infinite";


    /* ========================= */
    /* CARRUSEL INFINITO */
    /* ========================= */

    const carousels = document.querySelectorAll(".carousel");

    carousels.forEach(carousel => {

        const track = carousel.querySelector(".carousel-track");
        const cards = Array.from(carousel.querySelectorAll(".card-project"));
        const leftBtn = carousel.querySelector(".arrow.left");
        const rightBtn = carousel.querySelector(".arrow.right");

        if (!track || cards.length === 0) return;

        const visibleCards = 3;
        const gap = 40;
        let index = visibleCards;

        /* CLONAR TARJETAS CON EVENTOS */
        function cloneCardWithEvents(card) {
            const clone = card.cloneNode(true);

            const mainImg = clone.querySelector(".card-project > img");
            const favIcon = clone.querySelector(".fav-icon");

            if (favIcon && mainImg) {
                const imgSrc = mainImg.getAttribute("src");
                const type = favIcon.getAttribute("onclick").includes("'ilus'")
                    ? "ilus"
                    : "model";

                favIcon.onclick = function () {
                    toggleFav(this, imgSrc, type);
                };
            }

            return clone;
        }

        const firstClones = cards.slice(0, visibleCards).map(card => cloneCardWithEvents(card));
        const lastClones = cards.slice(-visibleCards).map(card => cloneCardWithEvents(card));

        firstClones.forEach(clone => track.appendChild(clone));
        lastClones.reverse().forEach(clone => track.prepend(clone));

        const allCards = carousel.querySelectorAll(".card-project");

        function updatePosition(animate = true) {
            const cardWidth = allCards[0].offsetWidth;
            const moveAmount = cardWidth + gap;

            track.style.transition = animate ? "transform 0.5s ease" : "none";
            track.style.transform = `translateX(-${index * moveAmount}px)`;
        }

        updatePosition(false);

        if (rightBtn) {
            rightBtn.addEventListener("click", () => {
                index++;
                updatePosition(true);
            });
        }

        if (leftBtn) {
            leftBtn.addEventListener("click", () => {
                index--;
                updatePosition(true);
            });
        }

        track.addEventListener("transitionend", () => {

            const totalRealCards = cards.length;

            if (index >= totalRealCards + visibleCards) {
                index = visibleCards;
                updatePosition(false);
            }

            if (index <= 0) {
                index = totalRealCards;
                updatePosition(false);
            }

        });

    });


    /* ========================= */
    /* MANTENER ESTADO FAVORITOS */
    /* ========================= */

    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    document.querySelectorAll(".card-project").forEach(card => {

        const mainImg = card.querySelector(".card-project > img");
        const favIcon = card.querySelector(".fav-icon");

        if (!mainImg || !favIcon) return;

        const imgSrc = mainImg.getAttribute("src");

        if (favoritos.some(f => f.src === imgSrc)) {
            favIcon.src = "img/fav2.png";
        }

    });


    /* ========================= */
    /* FORMULARIO CONTACTO */
    /* ========================= */

    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");
    const submitBtn = document.getElementById("submitBtn");

    if (form) {
        form.addEventListener("submit", function(e) {

            e.preventDefault();

            submitBtn.innerText = "Enviando...";
            submitBtn.disabled = true;

            const data = new FormData(form);

            fetch(form.action, {
                method: "POST",
                body: data,
                headers: { 'Accept': 'application/json' }

            }).then(response => {

                if (response.ok) {
                    successMessage.style.display = "block";
                    form.reset();

                    submitBtn.innerText = "Enviar";
                    submitBtn.disabled = false;

                    setTimeout(() => {
                        successMessage.style.display = "none";
                    }, 4000);
                }

            }).catch(() => {
                alert("Hubo un error. Intenta nuevamente.");
                submitBtn.innerText = "Enviar";
                submitBtn.disabled = false;
            });

        });
    }

});


/* ========================= */
/* FUNCIONES CONTACTO */
/* ========================= */

function copyText(text) {
    navigator.clipboard.writeText(text)
        .then(() => alert("Copiado ✅"))
        .catch(() => alert("No se pudo copiar"));
}


/* ========================= */
/* FAVORITOS CON STORAGE */
/* ========================= */

function toggleFav(icon, imgSrc, type) {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const index = favoritos.findIndex(item => item.src === imgSrc);

    if (index === -1) {
        favoritos.push({ src: imgSrc, type: type });
        icon.src = "img/fav2.png";
    } else {
        favoritos.splice(index, 1);
        icon.src = "img/fav1.png";
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}