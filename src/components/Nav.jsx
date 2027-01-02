import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import { nav, tel, PHONE_DISPLAY } from '../data/site';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  const { key } = useLocation();
  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!header.current?.contains(e.target)) setOpen(false); };
    const close = () => setOpen(false);
    const desktop = matchMedia('(min-width: 861px)');
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  return (
    <header className="mast" ref={header} onKeyDown={e => {
      if (e.key === 'Escape' && open) { setOpen(false); toggle.current.focus(); }
    }}>
      <div className="wrap mast-row">
        <Logo />
        <a className="call-small" aria-label={'Call Dr. Rajpal ' + PHONE_DISPLAY} href={tel()}><Icon name="phone" size={18} /><span>Call</span></a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} ref={toggle}><i/><i/></button>
        <nav id="main-nav" aria-label="Main" className={open ? 'is-open' : ''}>
          {nav.map(item => (
            <NavLink key={item.to} to={item.to} end>
              {item.label}<span lang="mai">{item.mai}</span>
            </NavLink>
          ))}
          <Link to="/contact/#visit" className="menu-visit">Book a visit<span lang="mai">भेटक समय तय करू</span></Link>
        </nav>
        <Link className="book" to="/contact/#visit" aria-label="Book a visit"><span lang="mai">भेटक समय तय करू</span> Book a visit <Icon name="arrow" size={20}/></Link>
      </div>
    </header>
  );
}
