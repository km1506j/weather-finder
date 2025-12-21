"use client";

import styles from "./ForecastItem.module.css";
import type { ForecastItemType } from "../types/weather";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getWeatherIcon } from "../utils/getWeatherIcon";

type Props = {
    item: ForecastItemType;
};

export default function ForecastItem({ item }: Props) {
    return (
        <li className={styles.item}>
            <span className={styles.time}>{item.time}</span>

            <FontAwesomeIcon
                icon={getWeatherIcon(item.icon)}
                className={item.icon.endsWith("n") ? styles.night : styles.day}
                size="lg"
            />

            <span className={styles.desc}>{item.description}</span>
            <span className={styles.temp}>{item.temp}℃</span>
        </li>
    );
}
