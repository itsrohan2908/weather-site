import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState, useEffect } from 'react';
import { getWeatherInfo } from './weatherService';

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        let defaultInfo = await getWeatherInfo("London");
        setWeatherInfo(defaultInfo);
      } catch (error) {
        console.error("Failed to fetch weather:", error);
      }
    })();
  }, []);

  let updateInfo = (result) => {
    setWeatherInfo(result);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ color: "white" }}>Weather App</h2>
      <SearchBox updateInfo={updateInfo} />
      <br />
      {weatherInfo ? <InfoBox info={weatherInfo} /> : <p style={{color: "white"}}>Loading...</p>}
    </div>
  );
}
