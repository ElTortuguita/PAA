import { useEffect, useState } from "react";

function FormularioPieza({
    guardarPieza,
    piezaEditando,
    cancelarEdicion
}) {
    const [nombre, setNombre] = useState("");
    const [tipo, setTipo] = useState("Moneda");
    const [pais, setPais] = useState("");
    const [anio, setAnio] = useState("");
    const [valor, setValor] = useState("");
    const [conservacion, setConservacion] = useState("Bueno");

    const anioActual = new Date().getFullYear();

    const limpiarFormulario = () => {
        setNombre("");
        setTipo("Moneda");
        setPais("");
        setAnio("");
        setValor("");
        setConservacion("Bueno");
    };

    useEffect(() => {
        if (piezaEditando !== null) {
            setNombre(piezaEditando.nombre);
            setTipo(piezaEditando.tipo);
            setPais(piezaEditando.pais);
            setAnio(piezaEditando.anio);
            setValor(piezaEditando.valor);
            setConservacion(piezaEditando.conservacion);
        } else {
            limpiarFormulario();
        }
    }, [piezaEditando]);

    const enviarFormulario = (evento) => {
        evento.preventDefault();

        if (
            nombre.trim() === "" ||
            tipo === "" ||
            pais.trim() === "" ||
            anio === "" ||
            valor === "" ||
            conservacion === ""
        ) {
            alert("Todos los campos son obligatorios");
            return;
        }

        if (Number(anio) <= 0) {
            alert("El año debe ser mayor que 0");
            return;
        }

        if (Number(anio) > anioActual) {
            alert(
                `El año de emisión no puede ser mayor a ${anioActual}`
            );
            return;
        }

        if (Number(valor) <= 0) {
            alert("El valor estimado debe ser mayor que 0");
            return;
        }

        const pieza = {
            id:
                piezaEditando !== null
                    ? piezaEditando.id
                    : Date.now(),
            nombre: nombre.trim(),
            tipo: tipo,
            pais: pais.trim(),
            anio: Number(anio),
            valor: Number(valor),
            conservacion: conservacion
        };

        const resultado = guardarPieza(pieza);

        if (resultado) {
            limpiarFormulario();
        }
    };

    const cancelar = () => {
        limpiarFormulario();
        cancelarEdicion();
    };

    return (
        <div className="card shadow-sm mb-4">
            <div
                className={
                    piezaEditando
                        ? "card-header bg-warning"
                        : "card-header bg-primary text-white"
                }
            >
                {piezaEditando
                    ? "Editar pieza"
                    : "Registrar nueva pieza"}
            </div>

            <div className="card-body">
                <form onSubmit={enviarFormulario}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Nombre de la pieza
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Ejemplo: Peso chileno"
                                value={nombre}
                                onChange={(evento) =>
                                    setNombre(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Tipo
                            </label>

                            <select
                                className="form-select"
                                value={tipo}
                                onChange={(evento) =>
                                    setTipo(evento.target.value)
                                }
                            >
                                <option value="Moneda">
                                    Moneda
                                </option>

                                <option value="Billete">
                                    Billete
                                </option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                País de origen
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Ejemplo: Chile"
                                value={pais}
                                onChange={(evento) =>
                                    setPais(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Año de emisión
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                min="1"
                                max={anioActual}
                                placeholder={`Máximo ${anioActual}`}
                                value={anio}
                                onChange={(evento) =>
                                    setAnio(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Valor estimado (USD)
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                min="0"
                                step="0.01"
                                placeholder="Ejemplo: 10.99"
                                value={valor}
                                onChange={(evento) =>
                                    setValor(evento.target.value)
                                }
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Estado de conservación
                            </label>

                            <select
                                className="form-select"
                                value={conservacion}
                                onChange={(evento) =>
                                    setConservacion(
                                        evento.target.value
                                    )
                                }
                            >
                                <option value="Malo">
                                    Malo
                                </option>

                                <option value="Regular">
                                    Regular
                                </option>

                                <option value="Bueno">
                                    Bueno
                                </option>

                                <option value="Excelente">
                                    Excelente
                                </option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={
                            piezaEditando
                                ? "btn btn-warning me-2"
                                : "btn btn-success"
                        }
                    >
                        {piezaEditando
                            ? "Actualizar pieza"
                            : "Guardar pieza"}
                    </button>

                    {piezaEditando && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={cancelar}
                        >
                            Cancelar
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default FormularioPieza;