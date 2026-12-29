import { Link } from 'react-router-dom';
import Logo from './Logo';
import { ContactLinks } from './Care';
import { site, nav, ui, WA_DISPLAY, wa } from '../data/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-reach">
          <h2 lang="mai">अहाँक पशु केँ इलाजक जरूरत अछि?</h2>
          <ContactLinks/>
        </div>
        <div className="foot-main">
          <div><Logo/><p>{site.taglineEn}</p></div>
          <nav aria-label="Footer">
            {nav.map(n=><Link to={n.to} key={n.to}><span lang="mai">{n.mai}</span> {n.label}</Link>)}
          </nav>
          <div className="foot-location">
            <a href={site.mapUrl} target="_blank" rel="noreferrer">{site.address} ↗</a>
            <p>{site.hours}</p>
          </div>
          <div className="foot-social">
            <a href={wa()} target="_blank" rel="noreferrer">WhatsApp <br/>{WA_DISPLAY}</a>
            <a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle} ↗</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="https://lovelace.co.in/" target="_blank" rel="noreferrer">Crafted by Lovelace ↗</a>
          <button type="button" onClick={() => { document.querySelector('.mast .brand').focus({preventScroll:true}); window.scrollTo({top:0}); }}><span lang="mai">{ui.backTop}</span> ↑</button>
        </div>
      </div>
    </footer>
  );
}
