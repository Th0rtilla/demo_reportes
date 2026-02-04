document.addEventListener("DOMContentLoaded", () => {

    const inicio = document.getElementById("inicio");
    const fin = document.getElementById("fin");
    const resultado = document.getElementById("resultado");

    function calcularMinutos() {
        if (!inicio.value || !fin.value) return;

        const [hInicio, mInicio] = inicio.value.split(":").map(Number);
        const [hFin, mFin] = fin.value.split(":").map(Number);

        const inicioMin = hInicio * 60 + mInicio;
        const finMin = hFin * 60 + mFin;

        let diferencia = finMin - inicioMin;

        // Cruce de día (23:00 → 01:00)
        if (diferencia < 0) {
            diferencia += 24 * 60;
        }

        resultado.textContent = `${diferencia} min`;
    }

    inicio.addEventListener("change", calcularMinutos);
    fin.addEventListener("change", calcularMinutos);

});

function agregarFila(){
    const tbody = document.querySelector("#tabla tbody");
    const fila = document.createElement("tr");

    fila.innerHTML =
        `<td><input type="time" id="inicio"></td>
                    <td><input type="time" id="atencion"></td>
                    <td>
                        <select class="motivos_de_paro" placeholder="Seleccione el motivo">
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
                        <select class="personal_relizo_trabajo">
                            <option value="" selected disabled>Elige una opción</option>
                            <option value="Lider">Lider</option>
                            <option value="Operador">Operador</option>
                            <option value="Mantenimiento">Mantemiento</option>
                            <option value="Etiquetador">Etiquetador</option>
                        </select>
                    </td>
                    <td>
                        <textarea class="acciones" id="acciones" rows="3" cols=auto placeholder="Acciones tomadas"></textarea>
                    </td>
                    <td>
                        <input type="time" id="fin">
                    </td>
                    <td id="resultado">0</td>
                    <td id="guardar"><button class="save">Guardar</button></td>`;
    tbody.appendChild(fila);
}