import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>What Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-avatar">{testimonial.avatar}</div>
              <p className="testimonial-message">"{testimonial.message}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <span>{testimonial.position}, {testimonial.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;