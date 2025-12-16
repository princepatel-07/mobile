import Carousel from 'react-bootstrap/Carousel';
import imgg from './assets/7heTFjyasng4khXKjTtA3d.jpg';
import imgg2 from './assets/i6.webp';
import imgg1 from './assets/samsung-galaxy-phones-in-2023.avif';




function Home() {
  return (
    <Carousel data-bs-theme="dark">

      {/* Slide 1 */}
      <Carousel.Item>
        <img
          className="d-block w-100 "
          src={imgg}
          alt="First Slide"
          
        />
      
      </Carousel.Item>

      {/* Slide 2 */}
      <Carousel.Item>
        <img
          className="d-block w-100 "
          src={imgg2}
          alt="Second Slide"
        />
       
      </Carousel.Item>

      {/* Slide 3 */}
      <Carousel.Item>
        <img
          className="d-block w-100 "
          src={imgg1}
          alt="Third Slide"
        />
        
      </Carousel.Item>

    </Carousel>
  );
}


export default Home;
