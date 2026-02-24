import React from 'react';

const Team = ({ members = [] }) => {
  return (
    <section id="team" className="team-section">
      <div className="container">
        <div className="section-heading">
          <h2>Meet Our Team</h2>
          <p>Talented professionals working together to bring your digital vision to life.</p>
        </div>

        <div className="team-grid">
          {members.map((member) => (
            <div key={member.id} className="member-card">
              <div className="avatar">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <div className="member-role">{member.role}</div>
              <p>{member.description}</p>
              <div className="member-contact">
                <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className="contact-pill">{member.phone}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
