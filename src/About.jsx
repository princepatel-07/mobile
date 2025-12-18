import React from 'react';
import aboutImg from './assets/abou.webp';

function About() {
  return (
    <section id="about" className="py-5">
      <div className="container">

        {/* Heading Section */}
        <div className="row justify-content-center text-center mb-4">
          <div className="col-lg-8">
            <h1 className="fw-bold mb-3">About Us</h1>
            <p className="text-muted">
              The iPhone 17 series features a significant camera upgrade across all models,
              integrating 48MP Fusion cameras on both the front and rear systems, along with
              advanced Apple Intelligence photography features.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="row align-items-center gy-4">

          {/* Text Column */}
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">
              iPhone 17 Pro Max Camera Information
            </h2>

            <p>
              <strong>48MP Main Camera:</strong> Features an ƒ/1.6 aperture and sensor-shift
              optical image stabilization. Captures super-high-resolution 24MP photos by
              default, offering a perfect balance of quality and file size. Also enables
              a 2x optical-quality telephoto zoom option.
            </p>

            <p>
              <strong>48MP Ultra Wide Camera:</strong> Offers a 13mm focal length, a
              120-degree field of view, and an ƒ/2.2 aperture, delivering significantly
              more detail than previous generations.
            </p>
          </div>

          {/* Image Column */}
          <div className="col-lg-6 text-center">
            <img
              src={aboutImg}
              alt="iPhone Camera"
              className="img-fluid rounded-4 shadow"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
