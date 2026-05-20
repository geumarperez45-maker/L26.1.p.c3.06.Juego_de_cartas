import Cl_mJugador from "../models/Cl_mJugador.js";
export default class Cl_cJugador {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarJugador(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mJugador({
            nombre: this.vista.nombre,
            cartas: this.vista.cartas,
        }));
        this.vista.ocultar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cJugador.js.map