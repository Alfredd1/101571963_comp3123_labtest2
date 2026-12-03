import axios from 'axios'

async function getForecasts(lat, lon) {
    try {
        const res = await axios.get("https://api.open-meteo.com/v1/forecast", {
            params: {
                latitude: lat,
                longitude: lon,
                current: "temperature_2m,weather_code",
                hourly: "temperature_2m",
                daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max,relative_humidity_2m_max,wind_speed_10m_max,uv_index_max",
                timezone: "auto",
            }
        })

        return res.data
    } catch (err){
        console.log(err)
    }
}

export default getForecasts;