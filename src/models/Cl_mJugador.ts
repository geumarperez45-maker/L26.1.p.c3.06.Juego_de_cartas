export default class Cl_mJugador {
    private _nombre: string = "";
    private _cartas: number[] = [];

    constructor({
        nombre,
        cartas,
    }: {
        nombre: string;
        cartas: number[];
    }) {
        this.nombre = nombre;
        this.cartas = cartas;
    }

    set nombre(nombre: string) {
        this._nombre = nombre;
    }

    get nombre(): string {
        return this._nombre;
    }

    set cartas(cartas: number[]) {
        // Validar que sean exactamente 3 cartas del 1 al 12
        this._cartas = cartas.map((c) => Math.min(12, Math.max(1, c)));
    }

    get cartas(): number[] {
        return this._cartas;
    }

    // Suma las 3 cartas usando reduce con arrow function
    calcularPuntuacion(): number {
        return this._cartas.reduce((acumulado, carta) => acumulado + carta, 0);
    }
}
