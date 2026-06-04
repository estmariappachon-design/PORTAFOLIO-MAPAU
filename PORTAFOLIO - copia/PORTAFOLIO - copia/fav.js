document.addEventListener("DOMContentLoaded", () => {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const container = document.getElementById("favContainer");
    const buttons = document.querySelectorAll(".fav-btn");

    const countIlus = document.getElementById("ilusCount");
    const countModel = document.getElementById("modelCount");


    /* ========================= */
    /* RENDER */
    /* ========================= */

    function render(tipo) {

        container.innerHTML = "";

        const filtrados = favoritos.filter(item => item.type === tipo);

        if (filtrados.length === 0) {
            container.innerHTML = "<p style='grid-column:1/-1;'>No tienes favoritos aún ⭐</p>";
            return;
        }

        filtrados.forEach(item => {

            const div = document.createElement("div");
            div.classList.add("fav-item");

            div.innerHTML = `
                <img src="${item.src}" alt="">
                <img src="img/fav2.png" class="fav-star">
            `;

            container.appendChild(div);
        });
    }


    /* ========================= */
    /* CONTADORES */
    /* ========================= */

    function actualizarContadores() {
        countIlus.textContent = favoritos.filter(f => f.type === "ilus").length;
        countModel.textContent = favoritos.filter(f => f.type === "model").length;
    }


    /* ========================= */
    /* BOTONES FILTRO */
    /* ========================= */

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {

            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const tipo = btn.dataset.type;
            render(tipo);
        });
    });


    actualizarContadores();
    render("ilus");

});