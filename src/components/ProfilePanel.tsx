const contacts = [
  { label: 'Mirembe-Peace', site: 'GitHub', icon: '/github.webp', href: 'https://github.com/Mirembe-Peace' },
  { label: 'in/mirembe-peace', site: 'LinkedIn', icon: '/linkedin.webp', href: 'https://www.linkedin.com/in/mirembe-peace-a76476325/' },
  { label: 'peace2de@gmail.com', site: 'Email', icon: '/gmail.webp', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=peace2de@gmail.com' },
  { label: '@this_engineer_peace', site: 'YouTube', icon: '/youtube.webp', href: 'https://www.youtube.com/@this_engineer_peace' },
];

const stack = [
  { name: 'Python', icon: '/python.webp' },
  { name: 'JavaScript', icon: '/javascript.webp' },
  { name: 'Java', icon: '/java.webp' },
  { name: 'HTML', icon: '/html.webp' },
  { name: 'CSS', icon: '/css.webp' },
  { name: 'C', icon: '/c.webp' },
  { name: 'MongoDB', icon: '/mongo.webp' },
  { name: 'Node.js', icon: '/node.webp' },
];

function ProfilePanel() {
  return (
    <div className="profile-panel">
      <div className="profile-intro">
        <img className="profile-picture" src="/profile.webp" alt="Mirembe Peace Mercy, smiling" width="148" height="148" />
        <div>
          <p className="my-name">Mirembe Peace Mercy</p>
          <p className="hook">Software Developer | Embedded Systems Engineering</p>
        </div>
      </div>
      <div className="profile-links">
        <a className="btn btn-outline-light cv-button" href="/Mirembe_Peace_Mercy_Resume_Updated.pdf" download>
          Download CV
        </a>
        <ul className="contacts">
          {contacts.map(({ label, site, icon, href }) => (
            <li key={site}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <img src={icon} alt="" width="22" height="22" />
                <span className="visually-hidden">{site}: </span>
                <span className="contact-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="tech-stack">
        <h2>Tech stack</h2>
        <ul>
          {stack.map(({ name, icon }) => (
            <li key={name}><img src={icon} alt="" width="20" height="20" />{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ProfilePanel;
