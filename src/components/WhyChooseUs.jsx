import React from 'react';
import '../style.css';
import '../App.css';
import GradientText from './GradientText';  // Import the GradientText component

const WhyChooseUs = () => {
  return (
    <section className="section bg-light" id="whychoose">
      <div className="container text-center">
        {/* Apply GradientText to the main title */}
        <h2 className="mb-5">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
          >
            Why Choose Us
          </GradientText>
        </h2>

        <div className="my-5">
          {/* Apply GradientText to the "Value Proposition" subtitle */}
          <h4 className="mb-3">
            <GradientText
              colors={["#2563eb", "#3b82f6", "#2563eb", "#3b82f6", "#2563eb"]}
              animationSpeed={3}
              showBorder={false}
            >
              Value Proposition
            </GradientText>
          </h4>
          <img src="/value propsition .png" className="img-fluid rounded shadow-sm" alt="Value Proposition" />
        </div>

        <div className="my-5">
          {/* Apply GradientText to the "Barriers to Entry" subtitle */}
          <h4 className="mb-3">
            <GradientText
              colors={["#2563eb", "#3b82f6", "#2563eb", "#3b82f6", "#2563eb"]}
              animationSpeed={3}
              showBorder={false}
            >
              Barriers to Entry
            </GradientText>
          </h4>
          <img src="/barrires.png" className="img-fluid rounded shadow-sm" alt="Barriers to Entry" />
        </div>

        <div className="my-5">
          {/* Apply GradientText to the "Our Uniqueness" subtitle */}
          <h4 className="mb-3">
            <GradientText
              colors={["#2563eb", "#3b82f6", "#2563eb", "#3b82f6", "#2563eb"]}
              animationSpeed={3}
              showBorder={false}
            >
              Our Uniqueness
            </GradientText>
          </h4>
          <img src="/uniqueness.png" className="img-fluid rounded shadow-sm" alt="Our Uniqueness" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
