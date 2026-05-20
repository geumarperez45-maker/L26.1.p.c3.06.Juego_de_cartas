export default class Cl_vJugador {
    inNombre;
    inCarta1;
    inCarta2;
    inCarta3;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("jugador");
        this.inNombre = document.getElementById("jugador_inNombre");
        this.inCarta1 = document.getElementById("jugador_inCarta1");
        this.inCarta2 = document.getElementById("jugador_inCarta2");
        this.inCarta3 = document.getElementById("jugador_inCarta3");
        this.btAceptar = document.getElementById("jugador_btAceptar");
        this.btCancelar = document.getElementById("jugador_btCancelar");
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    // Retorna array con las 3 cartas como números
    get cartas() {
        return [
            Number(this.inCarta1.value),
            Number(this.inCarta2.value),
            Number(this.inCarta3.value),
        ];
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        // Limpiar campos al mostrar
        this.inNombre.value = "";
        this.inCarta1.value = "";
        this.inCarta2.value = "";
        this.inCarta3.value = "";
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vJugador.js.map