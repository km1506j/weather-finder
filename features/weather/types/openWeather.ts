// 天気配列の中身
export type OpenWeatherCondition = {
    main: string;
    description: string; // 天気説明（日本語）
    icon: string;        // アイコンコード
};

export type OpenWeatherCurrentResponse = {
    weather: OpenWeatherCondition[];
    main: {
        temp: number;
    };
    dt: number; // UNIX時間
};

export type OpenWeatherForecastItem = {
    dt: number; // UNIX時間
    main: {
        temp: number;
    };
    weather: OpenWeatherCondition[];
};

export type OpenWeatherForecastResponse = {
    list: OpenWeatherForecastItem[];
    city: {
        name: string;
        country: string;
    };
};
