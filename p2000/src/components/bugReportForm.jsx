import React, { useState } from "react";
import { Button, Alert, Form, Row, Col } from "react-bootstrap";
import "../styles/bugReportForm.css";

const BugReportForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bugReport, setBugReport] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowAlert(true);
  };

  return (
    <div className="container">
      <h1 className="bold">Bugmelding Indienen</h1>
      <p>
        Heb je tijdens het gebruik van onze applicatie een probleem of fout
        ontdekt? Vul je naam, emailadres en een gedetailleerde beschrijving van
        het probleem in.
      </p>
      {showAlert && (
        <Alert variant="info" onClose={() => setShowAlert(false)} dismissible>
          Bedankt voor je melding! Bugmeldingen zijn momenteel niet beschikbaar.
        </Alert>
      )}
      <Form onSubmit={handleSubmit} data-bs-theme="dark">
        <Row>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Naam:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Vul je naam in"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group className="mb-3">
              <Form.Label>Emailadres:</Form.Label>
              <Form.Control
                type="email"
                placeholder="Vul je emailadres in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>
        <Form.Group className="mb-3">
          <Form.Label>Bug Beschrijving:</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Beschrijf de bug in detail"
            value={bugReport}
            onChange={(e) => setBugReport(e.target.value)}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Verzenden
        </Button>
      </Form>
    </div>
  );
};

export default BugReportForm;
