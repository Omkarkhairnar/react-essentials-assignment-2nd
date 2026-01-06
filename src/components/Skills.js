function Skills({ skills }) {
  return (
    <div>
      <h3>Skills</h3>
      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
