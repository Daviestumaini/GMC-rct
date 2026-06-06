import React from 'react';
import { Navbar, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <div className="App">
        
        <Navbar bg="light" expand="lg">
          <Navbar.Brand href="#home">My App</Navbar.Brand>
        </Navbar>

        <h1>Welcome</h1>

        <Card>
          <Card.Body>
            <Card.Title>Card 1</Card.Title>
            <Card.Text>This is the first card</Card.Text>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <Card.Title>Card 2</Card.Title>
            <Card.Text>This is the second card</Card.Text>
          </Card.Body>
        </Card>

        <Card>
          <Card.Body>
            <Card.Title>Card 3</Card.Title>
            <Card.Text>This is the third card</Card.Text>
          </Card.Body>
        </Card>

      </div>
    </>
  );
}

export default App;