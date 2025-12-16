
import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { TiSocialYoutube } from "react-icons/ti";


const footer = () => {
  return (
    <section id="contact">
         <footer className="bg-dark text-light pt-5 pb-3">
      <br />
            <br />
      <div className="container">
        <div className="row">

        
          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>
            <p>Email: contact@example.com</p>
            <p>Phone: +123 456 7890</p>
            <p>Address: 123 Street, City, Country</p>
          </div>

       
          <div className="col-md-4 mb-3">
            <h5>Follow Us</h5>
            <div className="d-flex gap-3 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                <FaInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                <RiTwitterXLine />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                <FaLinkedin />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-light fs-4">
                <TiSocialYoutube />
              </a>
            </div>
          </div>

        </div>

        <hr className="bg-light" />

        <p className="text-center mb-0">@ Your shop. All rights reserved.</p>
      </div>
    </footer>
    </section>
 
  );
};

export default footer;
