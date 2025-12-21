// 天気情報の共通部分
export type WeatherBase = {
  description: string; // 天気説明
  temp: number;        // 気温
  icon: string;        // アイコンファイル名 or パス
};

// 現在の天気
export type CurrentWeatherType = WeatherBase;

// 予報（日時つき）
export type ForecastWeatherType = WeatherBase & {
  date: string; // 例: "2025-12-13"
  time: string; // 例: "15:00"
};

// 日付ごと
export type ForecastItemType = {
    time: string;
    temp: number;
    description: string;
    icon: string;
};

export type DailyForecastType = {
    date: string;
    items: ForecastItemType[];
};
