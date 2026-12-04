const botonCarta = document.getElementById("btnCarta");
const productosExtra = document.getElementById("productosExtra");
const textoCarta = document.getElementById("textoCarta");

botonCarta.addEventListener("click", function () {

    const abierto = productosExtra.classList.toggle("abierto");

        botonCarta.classList.toggle("abierto", abierto);

        botonCarta.setAttribute("aria-expanded", abierto);

        textoCarta.textContent = abierto
            ? "Mostrar menos"
            : "Descubrir más";

        if (!abierto) {
            document.getElementById("carta").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

});