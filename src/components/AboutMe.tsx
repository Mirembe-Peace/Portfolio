function AboutMe() {
  return (
    <>
      <h2 className="section-title" id="about-title">About me</h2>
      <div className="readme">
        <p className="readme-file" aria-hidden="true">Mirembe-Peace / README.md</p>
        <div className="readme-body">
          <p className="readme-lead">
            I’m a software developer and embedded systems engineering enthusiast, building technology that
            bridges software and hardware.
          </p>
          <p>
            I enjoy taking an idea all the way to something people can use: planning the architecture, writing
            the code and, when the problem calls for it, working on the circuit underneath. Software
            engineering keeps my work structured and scalable. Hardware keeps it honest, because it has to
            work in the real world.
          </p>
          <div className="disciplines">
            <div className="discipline discipline-software">
              <h3>Software development</h3>
              <p>
                Full-stack development, web application architecture, backend systems and database management
                for digital platforms that are functional, scalable and centred on their users.
              </p>
            </div>
            <div className="discipline discipline-embedded">
              <h3>Embedded systems engineering</h3>
              <p>
                Microcontrollers, sensors and circuit design, and bringing intelligent technologies into
                practical devices that sense and respond to their surroundings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutMe;
