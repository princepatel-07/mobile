import Carousel from 'react-bootstrap/Carousel';
import imgg from './assets/7heTFjyasng4khXKjTtA3d.jpg';
import imgg2 from './assets/i6.webp';
import imgg1 from './assets/samsung-galaxy-phones-in-2023.avif';

function Home() {
  return (
    <Carousel fade interval={4000} pause="hover" controls indicators touch>

      {/* Slide 1 */}
      <Carousel.Item>
        <img
          className="d-block w-100 img-fluid"
          src={imgg}
          alt="First slide"
          style={{
            height: '70vh',
            objectFit: 'cover',
          }}
        />
      </Carousel.Item>

      {/* Slide 2 */}
      <Carousel.Item>
        <img
          className="d-block w-100 img-fluid"
          src={imgg2}
          alt="Second slide"
          style={{
            height: '70vh',
            objectFit: 'cover',
          }}
        />
      </Carousel.Item>

      {/* Slide 3 */}
      <Carousel.Item>
        <img
          className="d-block w-100 img-fluid"
          src={imgg1}
          alt="Third slide"
          style={{
            height: '70vh',
            objectFit: 'cover',
          }}
        />
      </Carousel.Item>

    </Carousel>
  );
}

export default Home;
