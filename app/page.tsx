"use client";

import { useState } from "react";
import { fetchWeatherByCity } from "@/features/weather/api/fetchWeatherByCity";
import type { CurrentWeatherType, DailyForecastType } from "@/features/weather/types/weather";
import SearchBar from "@/features/weather/_components/SearchBar";
import CurrentWeather from "@/features/weather/_components/CurrentWeather";
import ForecastList from "@/features/weather/_components/ForecastList";



export default function Page() {
    const [current, setCurrent] = useState<CurrentWeatherType | null>(null);
    const [forecast, setForecast] = useState<DailyForecastType[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (city: string) => {
        setLoading(true);
        setError(null);

        try {
            const { current, forecast } = await fetchWeatherByCity(city);
            setCurrent(current);
            setForecast(forecast);
        } catch (err) {
            setError(err instanceof Error ? err.message : "不明なエラー");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            <SearchBar
                onSearch={handleSearch}
                loading={loading}
            />

            {loading && <p>読み込み中...</p>}
            {error && <p>{error}</p>}
            {current && <CurrentWeather data={current} />}

            {forecast.length > 0 && (
                <ForecastList forecast={forecast} />
            )}
        </main>
    );
}