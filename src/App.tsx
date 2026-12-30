import AboutMe from './components/AboutMe.tsx';
import BlogPanel from './components/BlogPanel.tsx';
import Hero from './components/Hero.tsx';
import NavLinks from './components/NavLinks.tsx';
import ProfilePanel from './components/ProfilePanel.tsx';
import ProjectsPanel from './components/ProjectsPanel.tsx';

function App() {
  return (
    <div id="home">
      <a className="skip-link" href="#main">Skip to content</a>
      <NavLinks />
      <div className="layout">
        <aside className="profile" aria-label="Profile">
          <ProfilePanel />
        </aside>
        <main className="content" id="main" tabIndex={-1}>
          <Hero />
          <section id="about" aria-labelledby="about-title"><AboutMe /></section>
          <section id="projects-panel" aria-labelledby="projects-title"><ProjectsPanel /></section>
          <section id="blogs" aria-labelledby="blogs-title"><BlogPanel /></section>
        </main>
      </div>
    </div>
  );
}

export default App;
