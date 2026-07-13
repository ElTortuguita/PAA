function Buscador({
    busqueda,
    setBusqueda,
    orden,
    setOrden
}) {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-secondary text-white">
                Buscar y ordenar piezas
            </div>

            <div className="card-body">
                <div className="row">
                    <div className="col-md-8 mb-3 mb-md-0">
                        <label className="form-label">
                            Buscar por nombre, país, tipo o año
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ejemplo: Chile, Moneda, Peso o 1990"
                            value={busqueda}
                            onChange={(evento) =>
                                setBusqueda(evento.target.value)
                            }
                        />
                    </div>

                    <div className="col-md-4">
                        <label className="form-label">
                            Ordenar registros
                        </label>

                        <select
                            className="form-select"
                            value={orden}
                            onChange={(evento) =>
                                setOrden(evento.target.value)
                            }
                        >
                            <option value="nombreAsc">
                                Nombre A-Z
                            </option>

                            <option value="nombreDesc">
                                Nombre Z-A
                            </option>

                            <option value="anioAsc">
                                Año más antiguo
                            </option>

                            <option value="anioDesc">
                                Año más reciente
                            </option>

                            <option value="valorAsc">
                                Menor valor
                            </option>

                            <option value="valorDesc">
                                Mayor valor
                            </option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Buscador;