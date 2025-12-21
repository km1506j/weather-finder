import type {
    CurrentWeatherType,
    DailyForecastType,
} from "../types/weather";
import type { OpenWeatherForecastResponse } from "../types/openWeather";
import { buildGeoUrl, buildForecastUrl } from "../utils/buildUrl";

type Result = {
    current: CurrentWeatherType;
    forecast: DailyForecastType[];
};

export async function fetchWeatherByCity(
    city: string
): Promise<Result> {
    const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY!;

    /* ===== geo ===== */
    const geoRes = await fetch(buildGeoUrl(city, API_KEY));
    const geoData = await geoRes.json();
    console.log(API_KEY)
    if (!geoData[0]) {
        throw new Error("位置情報を取得できませんでした");
    }
    const { lat, lon } = geoData[0];

    /* ===== weather ===== */
    const weatherRes = await fetch(buildForecastUrl(lat, lon, API_KEY));
    const data: OpenWeatherForecastResponse = await weatherRes.json();

    /* ===== current ===== */
    const current: CurrentWeatherType = {
        description: data.list[0].weather[0].description,
        temp: Math.round(data.list[0].main.temp),
        icon: data.list[0].weather[0].icon,
    };

    /* ===== 3時間予報（日付ごと） ===== */
    const now = new Date();
    const map = new Map<string, DailyForecastType>();

    data.list
        .filter((item) => new Date(item.dt * 1000) >= now)
        .forEach((item) => {
            const dateObj = new Date(item.dt * 1000);
            const dateKey = dateObj.toLocaleDateString();

            if (!map.has(dateKey)) {
                map.set(dateKey, {
                    date: dateKey,
                    items: [],
                });
            }

            map.get(dateKey)!.items.push({
                time: dateObj.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                temp: Math.round(item.main.temp),
                description: item.weather[0].description,
                icon: item.weather[0].icon,
            });
        });

    const forecast = Array.from(map.values()).slice(0, 5);

    return { current, forecast };
}
