import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <img className="profile-pic" src="/profile.png" alt="Profile Picture" />
          <div className="about-text">
            <p>Hello! I'm John Carlo Estoy, a passionate web developer with a keen interest in creating innovative and user-friendly digital experiences. With expertise in modern web technologies, I strive to build applications that not only look great but also perform exceptionally.</p>
            <p>When I'm not coding, you can find me exploring the latest tech trends, contributing to open-source projects, or enjoying outdoor adventures. I'm always eager to take on new challenges and collaborate on exciting projects.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;