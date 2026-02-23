import React from "react";
import { Row, Col, Form, Container, Button, Card } from "react-bootstrap";
import WeatherIcons from "../WeatherIcons";

export const WeatherInfoIcons = {
  sunrise: "/icons/sunrise.svg",
  sunset: "/icons/sunset.svg",
  humidity: "/icons/humidity.svg",
  wind: "/icons/wind.svg",
  pressure: "/icons/pressure.svg",
  temp: "/icons/temp.svg",
};

const WeatherInfoComponents = (props) => {
  const { name, value } = props;
  return (
    <Col md="auto" className="text-center">
      <Card style={{ width: "10rem" }}>
        <Card.Img variant="top" src={WeatherInfoIcons[name]}></Card.Img>
        <Card.Body>
          <Card.Title>{value}</Card.Title>
          <Card.Text>{name}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
};

function WeatherComponents(props) {
  const { weather } = props;
  const isDay = weather?.weather[0].icon?.includes("d");
 const getTime = (timeStamp) => {
  const time = new Date(timeStamp * 1000);
  const hours = time.getHours();
  const minutes = time.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

  return (
    <Container className="text-center">
      <Row className="justify-content-md-center mb-4 text-center">
        <Col md="auto">
          <h2>
            {`${Math.floor(weather?.main?.temp)}°C | ${
              weather?.weather[0].description
            }`}
          </h2>
        </Col>
        <Col md="auto">
          <img
            src={WeatherIcons[weather?.weather[0]?.icon]}
            alt="Weather Icon"
            style={{ width: "100px", height: "100px" }}
          ></img>
        </Col>
      </Row>
      <Row className="justify-content-md-center mb-4">
        <Col md="auto">
          <h3>{`${weather?.name},${weather?.sys?.country}`}</h3>
        </Col>
      </Row>
      <h4>Weather Info</h4>
      <Row className="justify-content-md-center">
        <WeatherInfoComponents
          name={isDay ? "sunset" : "sunrise"}
          value={`${getTime(weather?.sys[isDay ? "sunset" : "sunrise"])}`}
        />
        <WeatherInfoComponents
          name="humidity"
          value={`${weather?.main?.humidity}%`}
        />
        <WeatherInfoComponents name="wind" value={`${weather?.wind?.speed} m/s`} />
        <WeatherInfoComponents
          name="pressure"
          value={`${weather?.main?.pressure} hpa`}
        />
      </Row>
    </Container>
  );
}

export default WeatherComponents;
