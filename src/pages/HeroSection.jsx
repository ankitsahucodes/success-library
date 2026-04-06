import React from "react";
import Sphere from "./Sphere";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-heading">
          Unlock Your Career Potential with Smart Reading and Continuous Growth.
        </h1>
        <p className="hero-subtext">
          We help you get industry-ready with resources and guidance tailored to
          your career goals.
        </p>

        <ul className="hero-points">
          <li>✅ Personalized Mentorship to Guide Your Career Path</li>
          <li>✅ Career Resources & Industry Insights</li>
          <li>✅ Hands-On Learning and Skill Enhancement</li>
          <li>✅ Connect with a Strong Global Alumni Network</li>
        </ul>
      </div>

      <Sphere />
    </div>
  );
}
