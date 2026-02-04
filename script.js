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
    const tbody = document.querySelector("#tabla tbody");
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td><input type="time" class="inicio"></td>
        <td><input type="time" class="atencion"></td>

        <td>
            <select class="motivos_de_paro">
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
            <select class="personal_realizo_trabajo">
                <option value="" selected disabled>Elige una opción</option>
                <option>Líder</option>
                <option>Operador</option>
                <option>Mantenimiento</option>
            </select>
        </td>

        <td><textarea class="acciones" rows="3"></textarea></td>

        <td><input type="time" class="fin"></td>

        <td class="resultado">0 min</td>

        <td class="botones">
        <button onclick="this.closest('tr').remove()" class="delete">Eliminar</button>
        <button class="save" onclick="guardarFila(this)">Guardar</button>
        </td>
    `;

    tbody.appendChild(fila);
}

function guardarFila(boton) {
    const fila = boton.closest("tr");
    const celdas = fila.querySelectorAll("td");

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

    // Quitar el botón guardar (opcional)
    boton.remove();
}

