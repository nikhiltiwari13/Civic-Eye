import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">About Civic Sense</h1>

      <p className="fs-5">
        <strong>Civic Sense</strong> is a community-driven platform dedicated to
        promoting awareness, responsibility, and respect for public spaces and
        rules. We believe that building a better society starts with individual
        actions.
      </p>

      <p className="fs-5">
        Our goal is to empower citizens to take part in positive civic action.
        Whether it’s reporting a violation or appreciating a good deed, every
        voice counts in making our surroundings better.
      </p>

      <p className="fs-5">
        Through our Complaint and Good Deeds sections, users can share
        real-world civic observations. Our Quiz section educates and engages
        people with short, informative questions about civic duties and
        responsibilities.
      </p>

      <p className="fs-5">
        Let's make civic sense a shared value — not just a subject. Your actions
        matter. Be part of the change!
      </p>

      <hr />

      <div className="text-center mt-4">
        <h5>
          Created by a passionate team of developers and responsible citizens.
          ✨
        </h5>
        <p>React | Express | MongoDB | Bootstrap</p>
      </div>
    </div>
  );
};

export default About;
