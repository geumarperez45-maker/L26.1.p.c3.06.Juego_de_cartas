import { I_vJuego } from "../interfaces/I_vJuego.js";

export default class Cl_vJuego implements I_vJuego {

    private lblPuntuaciones:        HTMLElement;
    private lblGanador:             HTMLElement;
    private lblPorcentaje:          HTMLElement;
    private lblCantidad:            HTMLElement;
    private lblUltimo:              HTMLElement;
    private lblSuperioresAlUltimo:  HTMLElement;
    private lblMetodosUsados:       HTMLElement;
    private btNuevoJugador:         HTMLButtonElement;

    constructor() {
        this.lblPuntuaciones = document.getElementById(
            "body_lblPuntuaciones"
        ) as HTMLElement;

        this.lblGanador = document.getElementById(
            "body_lblGanador"
        ) as HTMLElement;

        this.lblPorcentaje = document.getElementById(
            "body_lblPorcentaje"
        ) as HTMLElement;

        this.lblCantidad = document.getElementById(
            "body_lblCantidad"
        ) as HTMLElement;

        this.lblUltimo = document.getElementById(
            "body_lblUltimo"
        ) as HTMLElement;

        this.lblSuperioresAlUltimo = document.getElementById(
            "body_lblSuperioresAlUltimo"
        ) as HTMLElement;

        this.lblMetodosUsados = document.getElementById(
            "body_lblMetodosUsados"
        ) as HTMLElement;

        this.btNuevoJugador = document.getElementById(
            "body_btNuevoJugador"
        ) as HTMLButtonElement;
    }

    onNuevoJugador(callback: () => void): void {
        this.btNuevoJugador.onclick = callback;
    }

    reportar({
        puntuaciones,
        ganador,
        porcentajeMenorDiez,
        cantidad,
        ultimo,
        superioresAlUltimo,
        metodosUsados,
    }: {
        puntuaciones:        string;
        ganador:             string;
        porcentajeMenorDiez: string;
        cantidad:            number;
        ultimo:              string;
        superioresAlUltimo:  string;
        metodosUsados:       string;
    }): void {
        this.lblPuntuaciones.innerHTML       = puntuaciones;
        this.lblGanador.textContent          = ganador;
        this.lblPorcentaje.textContent       = porcentajeMenorDiez;
        this.lblCantidad.textContent         = String(cantidad);
        this.lblUltimo.textContent           = ultimo;
        this.lblSuperioresAlUltimo.textContent = superioresAlUltimo;
        this.lblMetodosUsados.textContent    = metodosUsados;
    }
}
