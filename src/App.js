import './App.css';
import {useEffect, useState} from "react";
import getForecasts from "./api/getForecast";
import DateButton from "./components/DateButton";
import { weatherCodes, getWeatherIcon } from "./weather";

function App() {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(null);
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getForecasts(latitude, longitude).then((result) => {
            setData(result);
          });
        },
        (error) => {
          console.error(error.message);
          getForecasts(43.65, -79.38).then((result) => {
            setData(result);
          });
        }
    );

  }, []);

  if (!data) return <p>Loading...</p>

    const selectedDate = new Date(data.daily.time[counter] + "T12:00:00");
    const selectedCode = data.daily.weather_code[counter];
    const SelectedIcon = getWeatherIcon(selectedCode);



  return (

      <div className="border-[3px] h-[75vh] w-3/4 mx-auto flex flex-col bg-[#598381] mt-12 rounded-2xl gap-6 p-5">
        <h2 className="text-2xl font-bold text-white border-b-2 border-white mx-auto mt-4">Weather Forecast</h2>

        <div className="border-[2px] border-white h-[60vh] w-[120vh] mx-auto flex flex-row mt-8 rounded-2xl bg-[#177E89]">
          <div className="flex flex-col border-white border-[1px] rounded-2xl w-1/3 p-3 justify-between p-7 bg-[#08605F]">
          {/*Date, temperature, location*/}
            <div>
              <h1 className="text-white text-4xl ">{selectedDate.toLocaleDateString("en-US", { weekday: "long"})}</h1>
              <p className="text-white text-xl ">{selectedDate.toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"})}</p>
              <p className="text-white text-xl ">{data.timezone}</p>
            </div>
            <div>
              <SelectedIcon className="text-7xl text-white" />
              <p className="text-white text-6xl">{data.daily.temperature_2m_max[counter]}{data.daily_units.temperature_2m_max}</p>
              <p className="text-white text-xl">{weatherCodes[selectedCode]}</p>
            </div>
          </div>
          <div className="">
          {/*Data*/}
            <div className="flex flex-row gap-10 mx-20 my-10 border-[3px] p-10">
              {data.daily.time.map((day, i) => (
                  <DateButton
                      key={day}
                      date={new Date(day + "T12:00:00")}
                      max={data.daily.temperature_2m_max[i]}
                      unit={data.daily_units.temperature_2m_max}
                      code={data.daily.weather_code[i]}
                      onSelect={() => setCounter(i)}
                      selected={counter === i}
                  />
              ))}


            </div>
            <div className="text-white text-2xl mx-20 flex flex-col gap-10 justify-between">
              <p>Precipitation: {data.daily.precipitation_probability_max[counter]}{data.daily_units.precipitation_probability_max}</p>
              <p>Relative Humidity: {data.daily.relative_humidity_2m_max[counter]}{data.daily_units.relative_humidity_2m_max}</p>
              <p>Wind Speed: {data.daily.wind_speed_10m_max[counter]} {data.daily_units.wind_speed_10m_max}</p>
              <p>UV Index: {data.daily.uv_index_max[counter]}</p>


            </div>
          </div>
        </div>

        {/*<p>Now: {data.current.temperature_2m}°C</p>*/}

        {/*{data.daily.time.map((day, i) => (*/}
        {/*    <p key={day}>*/}
        {/*      {day}: {data.daily.temperature_2m_min[i]}° to {data.daily.temperature_2m_max[i]}°*/}
        {/*    </p>*/}
        {/*))}*/}

      </div>
)
  ;
}

export default App;
