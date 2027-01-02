import { Link } from 'react-router-dom';
import Icon from './Icon';
import { site, services, process, tel, wa, ui, PHONE_DISPLAY, coverage } from '../data/site';

export function Bloom() {
  return <svg width="25" height="25" viewBox="0 0 32 32" aria-hidden="true">
    {Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+45*i+' 16 16)'} d="M16 1Q24 9 16 15Q8 9 16 1Z" fill="none" stroke="currentColor" strokeWidth="1.7"/>)}
    <circle cx="16" cy="16" r="5.3" fill="#fcb943" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="2" fill="currentColor" />
  </svg>;
}
export function Greeting({children}) {
  return <div className="greeting"><Bloom/><span lang="mai">{children}</span></div>;
}
export function ContactLinks() {
  return <div className="ways">
    <a className="action" href={wa()} target="_blank" rel="noreferrer" aria-label={ui.bookWaEn + ' · ' + ui.bookWa}>
      <Icon name="whatsapp" size={23}/><span lang="mai">{ui.bookWa}</span>
    </a>
    <a className="phone" href={tel()}>
      <Icon name="phone" size={21}/><span><small lang="mai">{ui.callNow}</small>{PHONE_DISPLAY}</span>
    </a>
  </div>;
}
export function Locations() {
  return <section className="places wrap section">
    <div><Greeting>इलाका</Greeting><h2>Darbhanga &amp; nearby villages</h2></div>
    <div>
      <p>Dr. Rajpal travels from {site.city}. Send your village name or a nearby landmark to check whether he can visit.</p>
      <p className="towns">{coverage.slice(0,-1).join(', ')}.</p>
      <a className="text-link" href={wa('Namaste Dr. Rajpal, do you visit my village? My location is: ')} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" size={19}/><span lang="mai">अपन गामक नाम पठाउ</span>
      </a>
    </div>
  </section>;
}
export function Steps() {
  return <section className="visit-steps">
    <div className="wrap section">
      <Greeting>घर पर सेवा कोना भेटत?</Greeting><h2>How a visit works</h2>
      <ol>
        {process.map(s => <li key={s.step}>
          <span className="step" lang="mai">{s.step}</span>
          <h3><span lang="mai">{s.mai}</span>{s.title}</h3>
          <p>{s.body}</p>
        </li>)}
      </ol>
      <Link to="/contact/#visit" className="text-link">Request a home visit <Icon name="arrow" size={20}/></Link>
    </div>
  </section>;
}
export function ServiceList() {
  return <section className="services-preview wrap section">
    <div>
      <Greeting>सेवा</Greeting>
      <h2>Care at home</h2>
      <p>From a calf in the cowshed to the dog asleep by your door, Dr. Rajpal sees your animals where they live.</p>
      <Link className="text-link" to="/services/"><span lang="mai">{ui.allServices}</span> <Icon name="arrow" size={20} /></Link>
    </div>
    <div className="service-lines">
      {services.map(s => <Link key={s.id} to={'/services/#'+s.id}>
        <Icon name={s.icon} size={28}/>
        <span lang="mai">{s.mai}</span>
        <span>{s.title}</span>
        <Icon name="arrow" size={22}/>
      </Link>)}
    </div>
  </section>;
}
