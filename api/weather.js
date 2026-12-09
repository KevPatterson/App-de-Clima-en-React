async function fetchWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function sendError(res, status, message) {
  res.setHeader("Content-Type", "application/json");
  return res.status(status).json({ message });
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendError(res, 405, "Método no permitido");
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return sendError(res, 503, "El servicio meteorológico no está configurado en el servidor");
  }

  const city = String(req.query?.city || "").trim();
  const country = String(req.query?.country || "").trim().toUpperCase();

  if (!city || !country) {
    return sendError(res, 400, "Debes indicar una ciudad y un país");
  }
  if (city.length > 100 || country.length > 3) {
    return sendError(res, 400, "La ubicación supera la longitud permitida");
  }

  try {
    const geoParams = new URLSearchParams({
      q: city + "," + country,
      limit: "1",
      appid: apiKey,
    });
    const geoUrl = "https://api.openweathermap.org/geo/1.0/direct?" + geoParams.toString();
    const geoResponse = await fetchWithTimeout(geoUrl);

    if (geoResponse.status === 401 || geoResponse.status === 403) {
      return sendError(res, 502, "La clave de OpenWeather configurada en el servidor no es válida");
    }
    if (geoResponse.status === 429) {
      return sendError(res, 429, "Se alcanzó el límite de consultas de OpenWeather");
    }
    if (!geoResponse.ok) {
      return sendError(res, 502, "OpenWeather no pudo resolver la ubicación");
    }

    const locations = await geoResponse.json();
    if (!Array.isArray(locations) || locations.length === 0) {
      return sendError(res, 404, "No se encontró la ubicación indicada");
    }

    const location = locations[0];
    const weatherParams = new URLSearchParams({
      lat: String(location.lat),
      lon: String(location.lon),
      appid: apiKey,
    });
    const weatherUrl = "https://api.openweathermap.org/data/2.5/weather?" + weatherParams.toString();
    const weatherResponse = await fetchWithTimeout(weatherUrl);

    if (weatherResponse.status === 401 || weatherResponse.status === 403) {
      return sendError(res, 502, "OpenWeather rechazó la consulta meteorológica");
    }
    if (weatherResponse.status === 429) {
      return sendError(res, 429, "Se alcanzó el límite de consultas de OpenWeather");
    }
    if (!weatherResponse.ok) {
      return sendError(res, 502, "OpenWeather no pudo obtener el clima de la ubicación");
    }

    const weather = await weatherResponse.json();
    return res.status(200).json(weather);
  } catch (error) {
    if (error?.name === "AbortError") {
      return sendError(res, 504, "OpenWeather tardó demasiado en responder");
    }
    return sendError(res, 502, "No se pudo conectar con el servicio meteorológico");
  }
};
