export default class Cl_mJugador {
    _nombre = "";
    _cartas = [];
    constructor({ nombre, cartas, }) {
        this.nombre = nombre;
        this.cartas = cartas;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set cartas(cartas) {
        // Validar que sean exactamente 3 cartas del 1 al 12
        this._cartas = cartas.map((c) => Math.min(12, Math.max(1, c)));
    }
    get cartas() {
        return this._cartas;
    }
    // Suma las 3 cartas usando reduce con arrow function
    calcularPuntuacion() {
        return this._cartas.reduce((acumulado, carta) => acumulado + carta, 0);
    }
}
//# sourceMappingURL=Cl_mJugador.js.map