function BlogPanel() {
  return (
    <>
      <h2 className="section-title" id="blogs-title">Blogs</h2>
      <article className="project-card blog-card">
        <div className="project-media">
          <img loading="lazy" decoding="async" src="/projects/thoughts.webp" alt="Light bulb inside a chalk-drawn thought bubble" />
        </div>
        <div className="project-body">
          <h3>3 Impossible things before breakfast</h3>
          <p className="project-info">
            Every morning before breakfast, I think of three impossible things. And I ponder on them throughout
            the day, returning to them from time to time like one might turn a pebble over in the hand, feeling
            its familiar weight yet discovering new textures each time.
          </p>
          <p className="project-info">
            <strong>1. The Prime Number Pattern That is Hiding in Plain Sight.</strong> Prime numbers are the
            atoms of arithmetic: simple in definition, elusive in pattern. The first of my impossible thoughts
            is this…
          </p>
          <a className="btn btn-primary" href="https://medium.com/@peace2de" target="_blank" rel="noopener noreferrer">
            Read more<span className="visually-hidden"> on Medium (opens in a new tab)</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </>
  );
}

export default BlogPanel;
