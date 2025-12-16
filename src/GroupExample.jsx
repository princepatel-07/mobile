import React from 'react'
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';

const GroupExample = () => {
  return (
    <div>
      <br /><br />

      <h1 style={{ textAlign: "center", fontFamily: "fangsong" }}>
        <b>SERVICES</b>
      </h1>

      <br /><br />

      <CardGroup>

        <Card>
          <Card.Img
            variant="top"
            src="https://avatars.mds.yandex.net/i?id=84a9b6de2a98b61f5fe235485510651af97be5e5-16409040-images-thumbs&n=13"
          />
          <Card.Body>
            <Card.Title>Schedule a visit</Card.Title>
            <Card.Text>

              Make an appointment at an Apple Authorised Service Provider or Apple Store
            </Card.Text>
          </Card.Body>
          <Card.Footer>
            <small className="text-muted">Updated recently</small>
          </Card.Footer>
        </Card>

        <Card>
          <Card.Img
            variant="top"
            src="https://avatars.mds.yandex.net/i?id=46f82b242af357efaeb47fb41fb7f34ba6fd09a9-5238257-images-thumbs&n=13"
          />
          <Card.Body>
            <Card.Title>iPhone Repair and Service</Card.Title>
            <Card.Text>
              We’re here to help. Apple-certified repairs are performed by trusted experts who only use genuine Apple parts – designed, tested and manufactured for Apple’s safety and performance standards.
            </Card.Text>
          </Card.Body>
          <Card.Footer>
            <small className="text-muted">Updated recently</small>
          </Card.Footer>
        </Card>

        <Card>
          <Card.Img
            variant="top"
            src="https://avatars.mds.yandex.net/i?id=58f90b8ef0778a7d4c0f7da2bf3b553057e38a63-4263155-images-thumbs&n=13"
          />
          <Card.Body>
            <Card.Title>Pick-up and delivery</Card.Title>
            <Card.Text>

              Schedule a pick-up, and we’ll return your iPhone when it’s ready
            </Card.Text>
          </Card.Body>
          <Card.Footer>
            <small className="text-muted">+91 09876 54321</small>
          </Card.Footer>
        </Card>

      </CardGroup>

      <br /><br />
    </div>
  );
}

export default GroupExample;
