const formulario = document.getElementById("losDatos");
const salida = document.getElementById("resultadoPrestamo");

formulario.addEventListener("submit", async function (e) {
    e.preventDefault(); // evita recarga

    const datos = {
        nombre: document.getElementById("elNombre").value,
        prestamo: Number(document.getElementById("elPrestamo").value),
        meses: Number(document.getElementById("losMeses").value),
        interes: Number(document.getElementById("losIntereses").value)
    };

    try {
        const respuesta = await fetch("/cachorrito", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        if (!respuesta.ok) {
            throw new Error("Error en el servidor");
        }

        const json = await respuesta.json();

        if (json.cuota !== undefined) {
            salida.value =
                json.nombre +
                " debe pagar $" +
                json.cuota +
                " cada mes";
        } else {
            salida.value = "La respuesta no contiene la clave cuota";
        }

    } catch (error) {
        salida.value = error.message;
    }
});