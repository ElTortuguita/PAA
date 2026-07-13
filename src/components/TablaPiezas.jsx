function TablaPiezas({
    piezas,
    editarPieza,
    eliminarPieza
}) {
    const obtenerColorConservacion = (estado) => {
        if (estado === "Excelente") {
            return "badge bg-success";
        }

        if (estado === "Bueno") {
            return "badge bg-primary";
        }

        if (estado === "Regular") {
            return "badge bg-warning text-dark";
        }

        return "badge bg-danger";
    };

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
                Catálogo numismático
            </div>

            <div className="card-body">
                {piezas.length === 0 ? (
                    <div className="alert alert-info mb-0">
                        No se encontraron piezas.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>País</th>
                                    <th>Año</th>
                                    <th>Valor estimado</th>
                                    <th>Conservación</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {piezas.map((pieza) => (
                                    <tr key={pieza.id}>
                                        <td>{pieza.nombre}</td>

                                        <td>{pieza.tipo}</td>

                                        <td>{pieza.pais}</td>

                                        <td>{pieza.anio}</td>

                                        <td>
                                            US${" "}
                                            {pieza.valor.toFixed(2)}
                                        </td>

                                        <td>
                                            <span
                                                className={obtenerColorConservacion(
                                                    pieza.conservacion
                                                )}
                                            >
                                                {
                                                    pieza.conservacion
                                                }
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    editarPieza(
                                                        pieza
                                                    )
                                                }
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    eliminarPieza(
                                                        pieza.id
                                                    )
                                                }
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TablaPiezas;