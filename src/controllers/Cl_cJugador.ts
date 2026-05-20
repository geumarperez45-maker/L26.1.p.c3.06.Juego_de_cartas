import { I_vJugador } from "../interfaces/I_vJugador.js";
import Cl_mJugador from "../models/Cl_mJugador.js";

export default class Cl_cJugador {
    private vista: I_vJugador;
    private callback!: (jugador: Cl_mJugador | null) => void;

    constructor(vista: I_vJugador) {
        this.vista = vista;

        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }

    solicitarJugador(callback: (jugador: Cl_mJugador | null) => void): void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btAceptarOnClick(): void {
        this.callback(
            new Cl_mJugador({
                nombre: this.vista.nombre,
                cartas: this.vista.cartas,
            })
        );
        this.vista.ocultar();
    }

    private btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
}
