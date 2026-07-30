import React from "react";
import "./Style.css";

const testimonials = [
  {
    id: 1,
    name: "Faryal Mir",
    location: "Islamabad",
    testimonial: "I absolutely love the abayas and hijabs from this online shop. The quality is excellent and the designs are beautiful. Highly recommended!",
  },
  {
    id: 2,
    name: "Anaya Khan",
    location: "Rawalpindi",
    testimonial: "The abayas and hijabs I purchased exceeded my expectations. The fabric is comfortable and the prices are reasonable. Will definitely shop here again!",
  },
  {
    id: 3,
    name: "Sarah",
    location: "Lahore",
    testimonial: "Outstanding collection of abayas and hijabs! The variety of styles and colors is impressive. The customer service is also top-notch.",
  },
];

const Testimonial = () => {
  return (
    <section className="home-section home-testimonials">
      <h2 className="home-section-title">What Our Customers Say</h2>
      <div className="testimonial-grid">
        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-card">
            <p className="testimonial-quote">"{t.testimonial}"</p>
            <p className="testimonial-name">{t.name}</p>
            <p className="testimonial-loc">{t.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
