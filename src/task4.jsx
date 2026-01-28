import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Alert from 'react-bootstrap/Alert';
import { useState } from 'react';
import { CountContext } from './CountContext';
import { useContext } from 'react';

function Task4() {

  const { count } = useContext(CountContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.length < 3) {
      setError("Name must be at least 3 characters");
      setSuccess("");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Invalid email address");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Form submitted successfully!");

    setName("");
    setEmail("");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  return (
    <>
      <h2>With Bootstrap</h2>

      <Form onSubmit={handleSubmit}>

        <Form.Group as={Row} className="mb-3">
          <Form.Label column sm="2">Name</Form.Label>
          <Col sm="10">
            <Form.Control
              type="text"
              value={name}
              placeholder="Enter name"
              onChange={(e) => setName(e.target.value)}
            />
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="mb-3">
          <Form.Label column sm="2">Email</Form.Label>
          <Col sm="10">
            <Form.Control
              type="email"
              value={email}
              placeholder="Enter email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Col>
        </Form.Group>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </Form>

      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      {success && <Alert variant="success" className="mt-3">{success}</Alert>}



       <h2>Task5 Counter madhala count ithe aahe  Page</h2>
      <h1>Count from Context: {count}</h1>
    </>
  );
}

export default Task4;
