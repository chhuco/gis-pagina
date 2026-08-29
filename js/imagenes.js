/*=========================================
        APARICIÓN DE LAS TARJETAS
=========================================*/

const tarjetas = document.querySelectorAll(".tarjeta");

function mostrarTarjetas() {

    const alturaPantalla = window.innerHeight;

    tarjetas.forEach((tarjeta) => {

        const posicion = tarjeta.getBoundingClientRect().top;

        if (posicion < alturaPantalla - 120) {

            tarjeta.classList.add("visible");

        }

    });

}

window.addEventListener("scroll", mostrarTarjetas);
window.addEventListener("load", mostrarTarjetas);


/*=========================================
        VISOR DE IMÁGENES
=========================================*/

const imagenes = document.querySelectorAll(".tarjeta img, .intro img");

const visor = document.createElement("div");
visor.id = "visor";

const imagenGrande = document.createElement("img");

visor.appendChild(imagenGrande);

document.body.appendChild(visor);

imagenes.forEach((img) => {

    img.addEventListener("click", () => {

        imagenGrande.src = img.src;

        visor.classList.add("activo");

        document.body.style.overflow = "hidden";

    });

});

visor.addEventListener("click", () => {

    visor.classList.remove("activo");

    document.body.style.overflow = "auto";

});


/*=========================================
        CERRAR CON ESC
=========================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        visor.classList.remove("activo");

        document.body.style.overflow = "auto";

    }

});


/*=========================================
        EFECTO DEL GATITO
=========================================*/

const gato = document.querySelector(".volver img");

if (gato) {

    gato.addEventListener("mouseenter", () => {

        gato.animate(

            [
                { transform: "scale(1)" },
                { transform: "scale(1.12) rotate(-4deg)" },
                { transform: "scale(1.05) rotate(4deg)" },
                { transform: "scale(1)" }

            ],

            {
                duration: 650
            }

        );

    });

}


/*=========================================
        EFECTO EN LAS IMÁGENES
=========================================*/

imagenes.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.03)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});