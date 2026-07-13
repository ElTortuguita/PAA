import { useEffect, useState } from "react";

import FormularioPieza from "./components/FormularioPieza";
import TablaPiezas from "./components/TablaPiezas";
import Buscador from "./components/Buscador";
import Paginacion from "./components/Paginacion";

function App() {
    const [piezas, setPiezas] = useState(() => {
        const datosGuardados =
            localStorage.getItem("piezasNumeristica");

        if (datosGuardados) {
            return JSON.parse(datosGuardados);
        }

        return [];
    });

    const [piezaEditando, setPiezaEditando] =
        useState(null);

    const [busqueda, setBusqueda] = useState("");
    const [orden, setOrden] = useState("nombreAsc");
    const [paginaActual, setPaginaActual] = useState(1);

    const registrosPorPagina = 5;

    useEffect(() => {
        localStorage.setItem(
            "piezasNumeristica",
            JSON.stringify(piezas)
        );
    }, [piezas]);

    useEffect(() => {
        setPaginaActual(1);
    }, [busqueda, orden]);

    const guardarPieza = (pieza) => {
        const piezaRepetida = piezas.some((item) => {
            const mismoNombre =
                item.nombre.toLowerCase() ===
                pieza.nombre.toLowerCase();

            const mismoAnio =
                item.anio === pieza.anio;

            const distintoRegistro =
                item.id !== pieza.id;

            return (
                mismoNombre &&
                mismoAnio &&
                distintoRegistro
            );
        });

        if (piezaRepetida) {
            alert(
                "Ya existe una pieza con el mismo nombre y año"
            );

            return false;
        }

        if (piezaEditando === null) {
            setPiezas([...piezas, pieza]);
        } else {
            const piezasActualizadas = piezas.map((item) =>
                item.id === pieza.id ? pieza : item
            );

            setPiezas(piezasActualizadas);
            setPiezaEditando(null);
        }

        return true;
    };

    const eliminarPieza = (id) => {
        const confirmar = window.confirm(
            "¿Está seguro de eliminar esta pieza?"
        );

        if (confirmar) {
            const piezasActualizadas = piezas.filter(
                (pieza) => pieza.id !== id
            );

            setPiezas(piezasActualizadas);

            if (
                piezaEditando &&
                piezaEditando.id === id
            ) {
                setPiezaEditando(null);
            }
        }
    };

    const editarPieza = (pieza) => {
        setPiezaEditando(pieza);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const cancelarEdicion = () => {
        setPiezaEditando(null);
    };

    const piezasFiltradas = piezas.filter((pieza) => {
        const textoBusqueda =
            busqueda.toLowerCase().trim();

        return (
            pieza.nombre
                .toLowerCase()
                .includes(textoBusqueda) ||
            pieza.pais
                .toLowerCase()
                .includes(textoBusqueda) ||
            pieza.tipo
                .toLowerCase()
                .includes(textoBusqueda) ||
            String(pieza.anio)
                .includes(textoBusqueda)
        );
    });

    const piezasOrdenadas = [...piezasFiltradas].sort(
        (piezaA, piezaB) => {
            if (orden === "nombreAsc") {
                return piezaA.nombre.localeCompare(
                    piezaB.nombre
                );
            }

            if (orden === "nombreDesc") {
                return piezaB.nombre.localeCompare(
                    piezaA.nombre
                );
            }

            if (orden === "anioAsc") {
                return piezaA.anio - piezaB.anio;
            }

            if (orden === "anioDesc") {
                return piezaB.anio - piezaA.anio;
            }

            if (orden === "valorAsc") {
                return piezaA.valor - piezaB.valor;
            }

            if (orden === "valorDesc") {
                return piezaB.valor - piezaA.valor;
            }

            return 0;
        }
    );

    const indiceUltimoRegistro =
        paginaActual * registrosPorPagina;

    const indicePrimerRegistro =
        indiceUltimoRegistro - registrosPorPagina;

    const piezasPaginaActual = piezasOrdenadas.slice(
        indicePrimerRegistro,
        indiceUltimoRegistro
    );

    const totalPaginas = Math.ceil(
        piezasOrdenadas.length / registrosPorPagina
    );

    useEffect(() => {
        if (
            totalPaginas > 0 &&
            paginaActual > totalPaginas
        ) {
            setPaginaActual(totalPaginas);
        }

        if (
            totalPaginas === 0 &&
            paginaActual !== 1
        ) {
            setPaginaActual(1);
        }
    }, [totalPaginas, paginaActual]);

    return (
        <div className="container mt-4 mb-5">
            <header className="text-center mb-4">
                <h1>
                    Catálogo de Colección de Monedas y Billetes
                </h1>

                <p className="text-muted mb-0">
                    Registro de monedas y
                    billetes
                </p>
            </header>

            <FormularioPieza
                guardarPieza={guardarPieza}
                piezaEditando={piezaEditando}
                cancelarEdicion={cancelarEdicion}
            />

            <Buscador
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                orden={orden}
                setOrden={setOrden}
            />

            <div className="mb-2 text-muted">
                Piezas registradas: {piezas.length}
            </div>

            <TablaPiezas
                piezas={piezasPaginaActual}
                editarPieza={editarPieza}
                eliminarPieza={eliminarPieza}
            />

            <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                cambiarPagina={setPaginaActual}
            />
        </div>
    );
}

export default App;