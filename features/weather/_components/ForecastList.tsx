"use client";

import styles from "./ForecastList.module.css";
import type { DailyForecastType } from "../types/weather";
import ForecastItem from "./ForecastItem";

type Props = {
    forecast: DailyForecastType[];
};

export default function ForecastList({ forecast }: Props) {
    return (
        <section className={styles.wrapper}>
            {forecast.map((day) => (
                <div key={day.date} className={styles.day}>
                    <h3 className={styles.date}>{day.date}</h3>

                    <ul className={styles.list}>
                        {day.items.map((item, index) => (
                            <ForecastItem
                                key={index}
                                item={item}
                            />
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}
