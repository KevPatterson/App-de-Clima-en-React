<div align="center">

# 🌤️ Buscador de Clima

### Consulta las condiciones meteorológicas por ciudad y país

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![OpenWeather](https://img.shields.io/badge/API-OpenWeather-EB6E4B?style=for-the-badge)](https://openweathermap.org/)

**Aplicación web que consulta el clima actual mediante el servicio de OpenWeather.**

</div>

---

## Descripción

El Buscador de Clima permite seleccionar una ciudad y un país para consultar la información meteorológica proporcionada por OpenWeather.

## Información mostrada

- Temperatura actual.
- Temperatura mínima y máxima cuando están disponibles en la respuesta.
- Condición meteorológica.
- Descripción e iconografía del clima.
- Indicador de carga durante la consulta.

## Tecnologías

- **React 18:** interfaz basada en componentes.
- **Vite 6:** servidor de desarrollo y compilación.
- **Axios:** solicitudes HTTP.
- **OpenWeather API:** fuente de datos meteorológicos.
- **CSS:** diseño de la interfaz.

## 🚀 Instalación

### Requisitos

- Node.js 18 o superior.
- npm.
- Una clave de API de OpenWeather.

### 1. Clonar el repositorio

~~~bash
git clone https://github.com/KevPatterson/App-de-Clima-en-React.git
cd App-de-Clima-en-React
~~~

### 2. Instalar dependencias

~~~bash
npm install
~~~

### 3. Configurar la API

Copia `.env.example` a `.env.local`:

**Windows PowerShell:**

~~~powershell
Copy-Item .env.example .env.local
~~~

**Linux / macOS:**

~~~bash
cp .env.example .env.local
~~~

Después, completa la clave privada del servidor:

~~~env
OPENWEATHER_API_KEY=tu_api_key_de_openweather
~~~

### 4. Iniciar la aplicación

~~~bash
npm run dev
~~~

Abre la dirección local indicada por Vite para probar la interfaz. Para ejecutar también la función `/api/weather` localmente, utiliza Vercel CLI (`vercel dev`) con las variables configuradas en `.env.local`.

### Función serverless

La ruta `GET /api/weather?city=...&country=...` resuelve la ubicación con la API de geocodificación de OpenWeather y devuelve el clima actual. La clave nunca se envía al navegador.

## Scripts disponibles

~~~bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilación de producción
npm run preview  # Vista previa del build
npm run lint     # Revisión con ESLint
~~~

## Seguridad de la clave

La clave de OpenWeather se utiliza únicamente en la función serverless `api/weather.js`, mediante `process.env.OPENWEATHER_API_KEY`. No uses un prefijo `VITE_` para esa clave: Vite incorpora esas variables al código que se entrega al navegador. Configura límites de uso en OpenWeather y aplica protección contra abuso en el despliegue.

**Aviso de seguridad del repositorio:** la clave que estuvo versionada y expuesta a través del frontend se retiró del archivo de entorno y del código cliente. Rótala en OpenWeather y configura la nueva como `OPENWEATHER_API_KEY` en el entorno serverless de Vercel. Elimina la antigua variable `VITE_API_KEY` del proyecto de Vercel. Un commit de eliminación no borra el valor del historial anterior.

## Consideraciones

Los datos dependen de la API externa, de su disponibilidad y de los límites asociados a la clave utilizada.

---

<div align="center">

Desarrollado por **[Kevin Reinaldo Patterson Forján](https://github.com/KevPatterson)**

[Repositorio](https://github.com/KevPatterson/App-de-Clima-en-React)

</div>
