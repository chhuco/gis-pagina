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
        PAUSAR LOS DEMÁS VIDEOS
=========================================*/

const videos = document.querySelectorAll("video");

videos.forEach((videoActual) => {

    videoActual.addEventListener("play", () => {

        videos.forEach((otroVideo) => {

            if (otroVideo !== videoActual) {

                otroVideo.pause();

            }

        });

    });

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
        REPRODUCCIÓN SUAVE
=========================================*/

videos.forEach((video) => {

    video.volume = 0.8;

});


/*=========================================
        EFECTO DE APARICIÓN
=========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});