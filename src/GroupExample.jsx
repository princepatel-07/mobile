import React from 'react';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const GroupExample = () => {
  return (
    <section id="services" className="py-5">
      <Container>

        {/* Heading */}
        <h1
          className="text-center fw-bold mb-5"
          style={{ fontFamily: 'fangsong' }}
        >
          SERVICES
        </h1>

        {/* Cards */}
        <Row className="g-4">
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src="https://avatars.mds.yandex.net/i?id=84a9b6de2a98b61f5fe235485510651af97be5e5-16409040-images-thumbs&n=13"
                className="img-fluid"
              />
              <Card.Body>
                <Card.Title>Schedule a Visit</Card.Title>
                <Card.Text>
                  Make an appointment at an Apple Authorised Service Provider or Apple Store.
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">Updated recently</small>
              </Card.Footer>
            </Card>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src="https://avatars.mds.yandex.net/i?id=46f82b242af357efaeb47fb41fb7f34ba6fd09a9-5238257-images-thumbs&n=13"
                className="img-fluid"
              />
              <Card.Body>
                <Card.Title>iPhone Repair & Service</Card.Title>
                <Card.Text>
                  Apple-certified repairs by trusted experts using genuine Apple parts.
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">Updated recently</small>
              </Card.Footer>
            </Card>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src="https://avatars.mds.yandex.net/i?id=58f90b8ef0778a7d4c0f7da2bf3b553057e38a63-4263155-images-thumbs&n=13"
                className="img-fluid"
              />
              <Card.Body>
                <Card.Title>Pick-up & Delivery</Card.Title>
                <Card.Text>
                  Schedule a pick-up, and we’ll return your iPhone when it’s ready.
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">+91 09876 54321</small>
              </Card.Footer>
            </Card>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default GroupExample;
