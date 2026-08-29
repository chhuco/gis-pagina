const intro = document.getElementById("intro");
const boton = document.getElementById("entrar");
const musica = document.getElementById("musica");

window.addEventListener("load", () => {

    document.querySelector(".contenido").style.opacity = "0";

});

boton.addEventListener("click", () => {

    musica.play();

    intro.classList.add("ocultar");

    setTimeout(() => {

        document.querySelector(".contenido").animate(

            [

                {opacity:0,transform:"translateY(80px)"},

                {opacity:1,transform:"translateY(0px)"}

            ],

            {

                duration:1800,

                fill:"forwards"

            }

        );

        document.querySelector(".contenido").style.opacity="1";

    },900);

});