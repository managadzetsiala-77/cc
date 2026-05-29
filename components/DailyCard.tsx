import type { Weather } from '../types/weather.types'
import WeatherIcon from './WeatherIcon'
import { getDay } from '../utils/weather.util'

export default function DailyCard({weather, date, i}: {weather: Weather; date: string; i: number}) {
  return (
    <div className='w-30 h-60 bg-gray-800 rounded-2xl mt-5'>
         <h2>{getDay(date).substring(0, 3)}</h2>
                <WeatherIcon weather_code={weather?.daily.weather_code[i]} />
                <h2>
                  max temp:{" "}
                  {weather?.daily?.temperature_2m_max[i].toFixed()}{" "}
                </h2>
                <h2>
                  min temp:{" "}
                  {weather?.daily?.temperature_2m_min[i].toFixed()}{" "}
                </h2>
    </div>
  )
}
