import ProgressBar from 'react-bootstrap/ProgressBar';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function ContextualExample() {
  return (
    <section className="py-5">
      <Container>

        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>

            <h4 className="mb-4 text-center fw-bold">
              Brand Popularity
            </h4>

            <div className="mb-3">
              <strong>VIVO</strong>
              <ProgressBar variant="success" now={40} />
            </div>

            <div className="mb-3">
              <strong>OPPO</strong>
              <ProgressBar variant="info" now={20} />
            </div>

            <div className="mb-3">
              <strong>SAMSUNG</strong>
              <ProgressBar variant="warning" now={60} />
            </div>

            <div className="mb-3">
              <strong>IPHONE</strong>
              <ProgressBar variant="danger" now={80} />
            </div>

          </Col>
        </Row>

      </Container>
    </section>
  );
}

export default ContextualExample;
