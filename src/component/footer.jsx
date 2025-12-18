import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { TiSocialYoutube } from "react-icons/ti";

const Footer = () => {
  return (
    <section id="contact">
      <footer className="bg-dark text-light py-5">
        <div className="container">

          <div className="row text-center text-md-start">

            {/* Contact */}
            <div className="col-12 col-md-4 mb-4">
              <h5 className="fw-bold mb-3">Contact Us</h5>
              <p className="mb-1">Email: contact@example.com</p>
              <p className="mb-1">Phone: +123 456 7890</p>
              <p className="mb-0">Address: 123 Street, City, Country</p>
            </div>

            {/* Social */}
            <div className="col-12 col-md-4 mb-4">
              <h5 className="fw-bold mb-3">Follow Us</h5>
              <div className="d-flex justify-content-center justify-content-md-start gap-3 fs-4">
                <a href="https://facebook.com" className="text-light" target="_blank" rel="noreferrer">
                  <FaFacebook />
                </a>
                <a href="https://instagram.com" className="text-light" target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://twitter.com" className="text-light" target="_blank" rel="noreferrer">
                  <RiTwitterXLine />
                </a>
                <a href="https://linkedin.com" className="text-light" target="_blank" rel="noreferrer">
                  <FaLinkedin />
                </a>
                <a href="https://youtube.com" className="text-light" target="_blank" rel="noreferrer">
                  <TiSocialYoutube />
                </a>
              </div>
            </div>

            {/* Info */}
            <div className="col-12 col-md-4 mb-4">
              <h5 className="fw-bold mb-3">Your Shop</h5>
              <p className="mb-0">
                Quality products, trusted service, and customer satisfaction.
              </p>
            </div>

          </div>

          <hr className="border-secondary" />

          <p className="text-center mb-0">
            © {new Date().getFullYear()} Your Shop. All rights reserved.
          </p>

        </div>
      </footer>
    </section>
  );
};

export default Footer;
