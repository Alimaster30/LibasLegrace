import React from "react";
import "./Style.css";

const AboutUsPage = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <h1 className="about-title">About Us</h1>
        <p className="about-intro">
          A fusion of modest clothing with an element of grace and elegance.
        </p>
      </div>

      {/* Content */}
      <div className="about-content">
        <section className="about-block">
          <h2>Our Story</h2>
          <p>
            Established in 2024, Libaslegrace emerged from the collective
            struggle of many Muslim women seeking to embrace modesty without
            compromising on elegance. "Verily, Allah is beautiful and He loves
            beauty" — we understand that modesty is the crown of a Muslim woman.
            Libaslegrace is dedicated to illuminating Allah's message and
            spreading positivity through the art of modest dressing.
          </p>
        </section>

        <section className="about-block">
          <h2>Our Mission</h2>
          <p>
            Our mission is to create a world where every woman feels comfortable
            and confident. We aim to inspire women to embrace modest wear as a
            source of empowerment and self-expression. Through our carefully
            curated collections, we provide a wardrobe that aligns with the
            values of modesty while offering chic and stylish options for every
            occasion.
          </p>
        </section>

        <section className="about-block">
          <h2>Our Products</h2>
          <p>
            Your decision to wear modest wear deserves to be celebrated with
            products that genuinely make your life easier, make you feel more
            comfortable and confident, and allow you to express your personal
            style. We take immense pride in using only the highest quality
            materials, precisely constructed to last.
          </p>
          <div className="about-products-grid">
            <span>Abaya</span>
            <span>All Over</span>
            <span>Hijab</span>
            <span>Hijab Pins</span>
            <span>Hijab Magnets</span>
            <span>Underscarves</span>
            <span>Scrunchies</span>
          </div>
        </section>

        <section className="about-block">
          <h2>Our Team</h2>
          <p>
            We are a dynamic team of individuals from diverse backgrounds,
            united by a shared passion for our mission. Our commitment is to
            create a world where every woman can feel comfortable and confident.
            Guided by principles of openness, respect, growth, creativity, and
            fun, the Libaslegrace team is dedicated to making a positive impact
            in the world of modest fashion.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
