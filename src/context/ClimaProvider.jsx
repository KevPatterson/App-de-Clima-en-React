import { useState, createContext } from 'react';

const ClimaContext = createContext();

const ClimaProvider = ({ children }) => {
    const [busqueda, setBusqueda] = useState({
        ciudad: '',
        pais: '',
    });

    const [resultado, setResultado] = useState({});
    const [cargando, setCargando] = useState(false);
    const [noResultado, setNoResultado] = useState('');

    const datosBusqueda = (e) => {
        setBusqueda({
            ...busqueda,
            [e.target.name]: e.target.value,
        });
    };

    const consultarClima = async (datos) => {
        setCargando(true);
        setNoResultado('');
        setResultado({});

        try {
            const params = new URLSearchParams({
                city: String(datos.ciudad || '').trim(),
                country: String(datos.pais || '').trim(),
            });
            const response = await fetch('/api/weather?' + params.toString(), {
                headers: { Accept: 'application/json' },
            });
            const data = await response.json().catch(() => ({}));

            if (response.status === 404) {
                setNoResultado(data.message || 'No se encontró la ubicación.');
                return;
            }

            if (!response.ok) {
                throw new Error(data.message || 'No fue posible consultar el servicio meteorológico.');
            }

            setResultado(data);
        } catch (error) {
            setNoResultado(error instanceof Error ? error.message : 'Error al obtener el clima.');
            setResultado({});
        } finally {
            setCargando(false);
        }
    };

    return (
        <ClimaContext.Provider
            value={{
                busqueda,
                datosBusqueda,
                consultarClima,
                resultado,
                cargando,
                noResultado,
            }}
        >
            {children}
        </ClimaContext.Provider>
    );
};

export { ClimaProvider };
export default ClimaContext;
