document.addEventListener("input", function (e) {

    if (!e.target.classList.contains("inicio") &&
        !e.target.classList.contains("fin")) return;

    const fila = e.target.closest("tr");

    const inicio = fila.querySelector(".inicio");
    const fin = fila.querySelector(".fin");
    const resultado = fila.querySelector(".resultado");

    if (!inicio.value || !fin.value) return;

    const [hInicio, mInicio] = inicio.value.split(":").map(Number);
    const [hFin, mFin] = fin.value.split(":").map(Number);

    let inicioMin = hInicio * 60 + mInicio;
    let finMin = hFin * 60 + mFin;

    let diferencia = finMin - inicioMin;

    // Cruce de día
    if (diferencia < 0) {
        diferencia += 24 * 60;
    }

    resultado.textContent = `${diferencia} min`;
});

function agregarFila() {
    const btnNuevaFila = document.getElementById("nuevaFila");
    btnNuevaFila.disabled = true;
    btnNuevaFila.classList.add("oculto");
    const tbody = document.querySelector("#tabla tbody");
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td><input type="time" class="inicio"></td>
        <td><input type="time" class="atencion" disabled></td>

        <td>
            <select class="motivos_de_paro" disabled>
                <option value="" selected disabled>Elige una opción</option>
                <option value="Etiquetadora">Fallo en Etiquetadora</option>
                <option value="Estrella">Fallo en Estrella Insertadora de Vasos</option>
                <option value="Pabiladora">Fallo en Pabiladora</option>
                <option value="Llenadora">Fallo en Llenadora</option>
                <option value="Separador">Fallo en Separador de Pucks</option>
                <option value="Empujador">Fallo en Empujador</option>
                <option value="Succionador">Fallo en Succionador</option>
                <option value="Banda T">Fallo en Banda Transportadora</option>
                <option value="Taponeadora">Fallo en Taponeadora</option>
                <option value="TKG">Fallo en TKG</option>
                <option value="Comida">Comida</option>
                <option value="Operacion">Operación</option>
            </select>
        </td>

        <td>
            <select class="personal_realizo_trabajo" disabled>
                <option value="" selected disabled>Elige una opción</option>
                <option>Líder</option>
                <option>Operador</option>
                <option>Mantenimiento</option>
                <option>Etiquetador</option>
            </select>
        </td>

        <td><textarea class="acciones" rows="3" disabled></textarea></td>

        <td><input type="time" class="fin" disabled></td>

        <td class="resultado">0 min</td>

        <td class="botones">
        <button class="delete" onclick="eliminarFila(this)">Eliminar</button>
        <button class="save" onclick="guardarFila(this)" disabled>Guardar</button>
        </td>
    `;
    tbody.appendChild(fila);
    configurarFlujo(fila);
}

function guardarFila(boton) {
    const fila = boton.closest("tr");
    const celdas = fila.querySelectorAll("td");
    const btnNuevaFila = document.getElementById("nuevaFila");


    celdas.forEach(td => {
        const input = td.querySelector("input, select, textarea");

        if (input) {
            let valor = input.value;

            // Para selects: mostrar el texto visible
            if (input.tagName === "SELECT") {
                valor = input.options[input.selectedIndex]?.text || "";
            }

            td.textContent = valor;
        }
    });

    boton.remove();

    btnNuevaFila.disabled = false;
    btnNuevaFila.classList.remove("oculto");
    toast("Paro guardado correctamente");
}


//Confirmacion de guardado
function toast(texto) {
    const t = document.getElementById("toast");
    t.textContent = texto;
    t.classList.remove("oculto");

    setTimeout(() => {
        t.classList.add("oculto");
    }, 3000);
}

//Confirmacion de eliminación
let filaAEliminar = null;

function eliminarFila(boton) {
    filaAEliminar = boton.closest("tr");

    document.getElementById("confirmacion").classList.remove("oculto");
}

document.getElementById("btnConfirmar").onclick = () => {
    const btnNuevaFila = document.getElementById("nuevaFila");
    if (filaAEliminar) filaAEliminar.remove();

    document.getElementById("confirmacion").classList.add("oculto");
    filaAEliminar = null;

    btnNuevaFila.classList.remove("oculto");
    btnNuevaFila.disabled = false;

};

document.getElementById("btnCancelar").onclick = () => {
    document.getElementById("confirmacion").classList.add("oculto");
    filaAEliminar = null;
};

//Llenado guiado
function configurarFlujo(fila) {
    const inicio = fila.querySelector(".inicio");
    const atencion = fila.querySelector(".atencion");
    const motivo = fila.querySelector(".motivos_de_paro");
    const personal = fila.querySelector(".personal_realizo_trabajo");
    const acciones = fila.querySelector(".acciones");
    const fin = fila.querySelector(".fin");
    const guardar = fila.querySelector(".save");

    inicio.addEventListener("change", () => {
        atencion.disabled = !inicio.value;
    });

    atencion.addEventListener("change", () => {
        motivo.disabled = !atencion.value;
    });

    motivo.addEventListener("change", () => {
        personal.disabled = !motivo.value;
    });

    personal.addEventListener("change", () => {
        acciones.disabled = !personal.value;
    });

    acciones.addEventListener("input", () => {
        fin.disabled = acciones.value.trim() === "";
    });

    fin.addEventListener("change", () => {
        guardar.disabled = !fin.value;
    });
}
