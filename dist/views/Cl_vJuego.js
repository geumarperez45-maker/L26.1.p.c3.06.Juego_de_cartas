export default class Cl_vJuego {
    lblPuntuaciones;
    lblGanador;
    lblPorcentaje;
    lblCantidad;
    lblUltimo;
    lblSuperioresAlUltimo;
    lblMetodosUsados;
    btNuevoJugador;
    constructor() {
        this.lblPuntuaciones = document.getElementById("body_lblPuntuaciones");
        this.lblGanador = document.getElementById("body_lblGanador");
        this.lblPorcentaje = document.getElementById("body_lblPorcentaje");
        this.lblCantidad = document.getElementById("body_lblCantidad");
        this.lblUltimo = document.getElementById("body_lblUltimo");
        this.lblSuperioresAlUltimo = document.getElementById("body_lblSuperioresAlUltimo");
        this.lblMetodosUsados = document.getElementById("body_lblMetodosUsados");
        this.btNuevoJugador = document.getElementById("body_btNuevoJugador");
    }
    onNuevoJugador(callback) {
        this.btNuevoJugador.onclick = callback;
    }
    reportar({ puntuaciones, ganador, porcentajeMenorDiez, cantidad, ultimo, superioresAlUltimo, metodosUsados, }) {
        this.lblPuntuaciones.innerHTML = puntuaciones;
        this.lblGanador.textContent = ganador;
        this.lblPorcentaje.textContent = porcentajeMenorDiez;
        this.lblCantidad.textContent = String(cantidad);
        this.lblUltimo.textContent = ultimo;
        this.lblSuperioresAlUltimo.textContent = superioresAlUltimo;
        this.lblMetodosUsados.textContent = metodosUsados;
    }
}
//# sourceMappingURL=Cl_vJuego.js.map