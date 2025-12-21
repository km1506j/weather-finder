import {
    faSun,
    faMoon,
    faCloudSun,
    faCloudMoon,
    faCloud,
    faCloudRain,
    faSnowflake,
    faBolt,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export function getWeatherIcon(iconCode: string): IconDefinition {
    const isNight = iconCode.endsWith("n");
    const code = iconCode.slice(0, 2); // "01", "02", etc.

    switch (code) {
        case "01":
            return isNight ? faMoon : faSun;
        case "02":
            return isNight ? faCloudMoon : faCloudSun;
        case "03":
        case "04":
            return faCloud;
        case "09":
        case "10":
            return faCloudRain;
        case "11":
            return faBolt;
        case "13":
            return faSnowflake;
        default:
            return faCloud;
    }
}
