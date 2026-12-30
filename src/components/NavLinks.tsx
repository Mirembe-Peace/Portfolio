import { useEffect, useRef, useState } from 'react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects-panel' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Notes', href: 'https://github.com/Mirembe-Peace/NOTES' },
];

function NavLinks() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open, Escape, a tap outside it, tabbing out of it
  // or growing to the desktop layout all close it.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onDesktop = () => setOpen(false);

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="site-header-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/logo-96.webp" alt="" width="36" height="36" className="brand-logo" />
          Mirembe Peace Mercy
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-controls="site-menu"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span className="menu-bars" aria-hidden="true"></span>
        </button>
        <nav id="site-menu" className={open ? 'site-menu is-open' : 'site-menu'} aria-label="Main">
          <ul>
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  {...(href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavLinks;
