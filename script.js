const inicio = document.getElementById("inicio");
const sorpresa = document.getElementById("sorpresa");
const carta = document.getElementById("carta");
const final = document.getElementById("final");

const abrirBtn = document.getElementById("abrirBtn");
const regalo = document.getElementById("regalo");
const continuarBtn = document.getElementById("continuarBtn");
const cartaBtn = document.getElementById("cartaBtn");

const musica = document.getElementById("musica");


function mostrarPantalla(pantalla) {

    inicio.classList.remove("activa");
    sorpresa.classList.remove("activa");
    carta.classList.remove("activa");
    final.classList.remove("activa");

    pantalla.classList.add("activa");
}


function abrirRegalo() {

    if (musica) {

        musica.volume = 0.35;

        musica.play().catch(function(error) {

            console.log("No se pudo iniciar la música:", error);

        });
    }


    const tapa = document.querySelector(".tapa");

    if (tapa) {

        tapa.style.transform =
            "rotate(-25deg) translateY(-25px)";
    }


    crearParticulas();


    setTimeout(function() {

        mostrarPantalla(sorpresa);

    }, 900);
}


abrirBtn.addEventListener(
    "click",
    abrirRegalo
);


regalo.addEventListener(
    "click",
    abrirRegalo
);


continuarBtn.addEventListener(
    "click",
    function() {

        mostrarPantalla(carta);

    }
);


cartaBtn.addEventListener(
    "click",
    function() {

        mostrarPantalla(final);

    }
);


function crearParticulas() {

    const simbolos = [
        "✦",
        "✧",
        "♡"
    ];


    for (
        let i = 0;
        i < 30;
        i++
    ) {

        setTimeout(function() {

            const particula =
                document.createElement("div");


            particula.textContent =
                simbolos[
                    Math.floor(
                        Math.random() *
                        simbolos.length
                    )
                ];


            particula.style.position =
                "fixed";


            particula.style.left =
                Math.random() * 100 + "vw";


            particula.style.bottom =
                "-30px";


            particula.style.color =
                "white";


            particula.style.fontSize =
                12 +
                Math.random() * 20 +
                "px";


            particula.style.zIndex =
                "100";


            particula.style.pointerEvents =
                "none";


            particula.style.animation =
                "subirParticula " +
                (3 + Math.random() * 3) +
                "s linear forwards";


            document.body.appendChild(
                particula
            );


            setTimeout(function() {

                particula.remove();

            }, 6500);


        }, i * 70);
    }
}


const estilo =
    document.createElement("style");


estilo.textContent = `

@keyframes subirParticula {

    0% {

        opacity: 0;

        transform:
            translateY(0)
            rotate(0deg)
            scale(0.7);
    }

    15% {

        opacity: 1;
    }

    100% {

        opacity: 0;

        transform:
            translateY(-110vh)
            rotate(180deg)
            scale(1.3);
    }
}

`;


document.head.appendChild(estilo);