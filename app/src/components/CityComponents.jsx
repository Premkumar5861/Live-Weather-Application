import React from "react";
import {
  Row,
  Col,
  Image,
  Button,
  Form,
  Card,
  Container,
} from "react-bootstrap";

function CityComponents(props) {
  const { updateCity, featchWeather } = props; //intha idatthula props destructer  pannurom
  return (
    <>
     
        <Row>
          <Col md={4}></Col>
          <Col md={4}>
           <Card>
            <Container style={{ padding: "25px" }} className="text-center">
              <Row className="justify-content-md-center">
                <Col md="auto">
                  <Image src="/icons/weather.png" roundedCircle width={100}></Image>
                </Col>
              </Row>
              <Row className="justify-content-md-center">
                <Col md="auto">
                  <h2>Find Weather of Your City</h2>
                </Col>
              </Row>

              <Form onSubmit={featchWeather}>
                <Form.Group controlId="cityinput">
                  <Form.Control
                    type="text"
                    placeholder="City"
                    onChange={(e) => updateCity(e.target.value)}
                    required
                  ></Form.Control>
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100 mt-3">
                  Search
                </Button>
              </Form>
            </Container>
            </Card>
          </Col>
            
          <Col md={4}></Col>
        </Row>
    
    </>
  );
}

export default CityComponents;
