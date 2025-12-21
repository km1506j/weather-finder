"use client";

import styles from "./CurrentWeather.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getWeatherIcon } from "../utils/getWeatherIcon";
import type { CurrentWeatherType } from "../types/weather";

type Props = {
    data: CurrentWeatherType;
};

export default function CurrentWeather({ data }: Props) {
    return (
        <section className={styles.current}>
            <h2 className={styles.title}>現在の天気</h2>

            <div className={styles.card}>
                <FontAwesomeIcon icon={getWeatherIcon(data.icon)} size="3x" />

                <div className={styles.info}>
                    <p className={styles.description}>{data.description}</p>
                    <p className={styles.temp}>{data.temp}℃</p>
                </div>
            </div>
        </section>
    );
}
