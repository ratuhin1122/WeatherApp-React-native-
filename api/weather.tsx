import { apiKey } from "../constants";

interface WeatherForecastParams {
  cityName: string;
  days: string | number;
}

interface LocationParams {
  cityName: string;
}

const forecastEndpoint = (params: WeatherForecastParams): string => `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${params.cityName}&days=${params.days}&aqi=no&alerts=no`;
const locationEndpoint = (params: LocationParams): string => `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${params.cityName}`;

//Making apicall

const apicall = async <T = any>(endpoint: string): Promise<T | undefined> => {
    try {
        const response = await fetch(endpoint);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        return undefined;
    }
};

export const fetchWeatherForecast = (params: WeatherForecastParams) => {
    return apicall(forecastEndpoint(params));
}

export const fetchLocations = (params: LocationParams) => {
    return apicall(locationEndpoint(params));
}