import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import './SearchBox.css';
import { getWeatherInfo } from './weatherService';

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    try {
      console.log("Searching weather for:", city);
      setError(false);
      let newInfo = await getWeatherInfo(city);
      updateInfo(newInfo);
      setCity(""); // clear input after search
    } catch (error) {
      setError(true);
    }
  };

  return (
    <div className='searchbox'>
      <form onSubmit={handleSubmit}>
        <TextField
          required
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
        />
        <br /><br />
        <Button variant="outlined" type='submit'>Search</Button>

        {error && <p className='error' style={{color: "red"}}>Sorry, we can not find this place</p>}
      </form>
    </div>
  );
}
