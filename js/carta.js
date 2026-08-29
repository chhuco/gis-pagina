/*=========================================
        ANIMACIÓN DE LA CARTA
=========================================*/

const carta = document.querySelector(".carta");

window.addEventListener("load", () => {

    carta.style.opacity = "0";
    carta.style.transform = "translateY(50px)";

    setTimeout(() => {

        carta.style.transition = "all 1s ease";

        carta.style.opacity = "1";
        carta.style.transform = "translateY(0)";

    }, 300);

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
        EFECTO EN EL TÍTULO
=========================================*/

const titulo = document.querySelector("h1");

setInterval(() => {

    titulo.animate(

        [

            {
                textShadow: "0 0 12px hotpink, 0 0 30px deeppink"
            },

            {
                textShadow: "0 0 22px white, 0 0 45px hotpink"
            },

            {
                textShadow: "0 0 12px hotpink, 0 0 30px deeppink"
            }

        ],

        {

            duration: 3000

        }

    );

},3000);


/*=========================================
        SCROLL SUAVE AL ABRIR
=========================================*/

window.scrollTo({

    top:0,

    behavior:"smooth"

});