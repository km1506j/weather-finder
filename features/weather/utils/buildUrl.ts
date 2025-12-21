const GEO_BASE_URL = "https://api.openweathermap.org/geo/1.0/direct";
const FORECAST_BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export const buildGeoUrl = (city: string, apiKey: string) => {
    const params = new URLSearchParams({
        q: `${city},JP`,
        limit: "1",
        appid: apiKey,
    });

    return `${GEO_BASE_URL}?${params.toString()}`;
};

export const buildForecastUrl = (
    lat: number,
    lon: number,
    apiKey: string
) => {
    const params = new URLSearchParams({
        lat: lat.toString(),
        lon: lon.toString(),
        units: "metric",
        lang: "ja",
        appid: apiKey,
    });

    return `${FORECAST_BASE_URL}?${params.toString()}`;
};
