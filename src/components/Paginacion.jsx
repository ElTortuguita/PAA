function Paginacion({
    paginaActual,
    totalPaginas,
    cambiarPagina
}) {
    if (totalPaginas <= 1) {
        return null;
    }

    return (
        <nav className="mt-3">
            <ul className="pagination justify-content-center">
                <li
                    className={
                        paginaActual === 1
                            ? "page-item disabled"
                            : "page-item"
                    }
                >
                    <button
                        type="button"
                        className="page-link"
                        onClick={() =>
                            cambiarPagina(paginaActual - 1)
                        }
                    >
                        Anterior
                    </button>
                </li>

                {Array.from(
                    { length: totalPaginas },
                    (_, indice) => indice + 1
                ).map((numeroPagina) => (
                    <li
                        key={numeroPagina}
                        className={
                            paginaActual === numeroPagina
                                ? "page-item active"
                                : "page-item"
                        }
                    >
                        <button
                            type="button"
                            className="page-link"
                            onClick={() =>
                                cambiarPagina(numeroPagina)
                            }
                        >
                            {numeroPagina}
                        </button>
                    </li>
                ))}

                <li
                    className={
                        paginaActual === totalPaginas
                            ? "page-item disabled"
                            : "page-item"
                    }
                >
                    <button
                        type="button"
                        className="page-link"
                        onClick={() =>
                            cambiarPagina(paginaActual + 1)
                        }
                    >
                        Siguiente
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default Paginacion;