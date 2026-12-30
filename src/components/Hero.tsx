import { projects } from '../data/projects.ts';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          I build <span className="text-software">software</span> and the{' '}
          <span className="text-embedded">hardware</span> it talks to.
        </h1>
        <p>
          I’m Peace Mercy, a software developer with a second home in embedded systems. I work on web
          platforms, backends and the electronics that connect them to the physical world.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects-panel">View projects</a>
          <a
            className="btn btn-outline-light"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=peace2de@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Every project as a commit, on the branch it belongs to. */}
      <div className="terminal">
        <p className="terminal-command"><span aria-hidden="true">$ </span>git log --graph --all</p>
        <p className="branches">
          <span className="text-software">software</span>
          <span className="text-embedded">embedded</span>
        </p>
        <ol className="commits">
          {projects.map(({ id, title, discipline }) => (
            <li key={id} className={`commit commit-${discipline}`}>
              <a href={`#${id}`}>
                {title}
                <span className="visually-hidden"> ({discipline})</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Hero;
