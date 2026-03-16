import React from 'react';
import './Reflection.css';

const Reflection = () => {
  const reflections = [
    {
      title: 'Learning Journey',
      period: '2022 - Present',
      description: 'Embracing continuous learning in web development. Every project teaches something new about user experience, performance optimization, and clean code practices.'
    },
    {
      title: 'Growth Mindset',
      period: '2020 - 2022',
      description: 'Realizing that every challenge is an opportunity to grow. Learning from failures and celebrating small wins in the development process.'
    },
    {
      title: 'Passion for Code',
      period: '2019 - 2020',
      description: 'Discovering the joy of creating something from nothing. Understanding that coding is not just a skill, but a way of thinking and problem-solving.'
    }
  ];

  return (
    <section id="reflection" className="reflection">
      <div className="container">
        <h2>My Reflections</h2>
        <div className="timeline">
          {reflections.map((reflection, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{reflection.title}</h3>
                <span className="period">{reflection.period}</span>
                <p>{reflection.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reflection;