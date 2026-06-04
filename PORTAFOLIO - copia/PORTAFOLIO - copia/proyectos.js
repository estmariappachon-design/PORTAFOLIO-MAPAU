// FAVORITOS

document.querySelectorAll(".fav-icon").forEach(icon => {
    icon.addEventListener("click", function(e){
        e.stopPropagation();

        if(this.src.includes("fav1")){
            this.src = "fav2.png";
        }else{
            this.src = "fav1.png";
        }
    });
});

// CARRUSEL

document.querySelectorAll(".carousel").forEach(carousel=>{
    const track = carousel.querySelector(".carousel-track");
    const leftBtn = carousel.querySelector(".left");
    const rightBtn = carousel.querySelector(".right");

    leftBtn.addEventListener("click", ()=>{
        track.scrollBy({ left: -300, behavior: "smooth" });
    });

    rightBtn.addEventListener("click", ()=>{
        track.scrollBy({ left: 300, behavior: "smooth" });
    });
});