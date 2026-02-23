import React, { useState } from "react";
import  axios  from "axios";
import { Container } from "react-bootstrap";
import WeatherComponents from "./components/WeatherComponents";
import CityComponents from "./components/CityComponents";

import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

function App() {
  const [city, updateCity] = useState();
  const [weather, updateWeather] = useState();
  const [error,setError]=useState("")

  const featchWeather = async (e) => {
    e.preventDefault();
    const APIKEY = "f625b1fde9e69064f26e327690bf6b9b";
    try{
      const response = await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`
    );
    updateWeather(response.data);
    setError("")
    
    }
    catch(err){
      setError('Error fetching the weather data please provide a correct city name')
    }
  };

  return (
    <>
    

      <Container className="mt-4  text-center">
        <h3>PKMR Weather App</h3>
        {city && weather ? 
          <WeatherComponents weather={weather} city={city} />
         : 
          <CityComponents
            updateCity={updateCity}
            featchWeather={featchWeather}
          />
        }
        {error && (
          <Modal show={true} onHide={()=>setError("")}>
            <Modal.Header closeButton>
              <Modal.Title>Error</Modal.Title>
            </Modal.Header>
            <Modal.Body>{error}</Modal.Body>
            <Modal.Footer><Button variant="secondary" onClick={()=>setError("")}>Close</Button></Modal.Footer>
          </Modal>
        )}
      </Container>
    </>
  );
}

export default App;
