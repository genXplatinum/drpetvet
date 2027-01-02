import { services, wa, tel, PHONE_DISPLAY } from '../data/site';
import Icon from '../components/Icon';
import { Steps, Greeting } from '../components/Care';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Services() {
  const { hash } = useLocation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <>
      <div className="wrap">
        <header className="page-title">
          <div><Greeting>सेवा</Greeting><h1 lang="mai">सभ तरहक पशुक इलाज</h1></div>
          <div><h2>Home visit services</h2><p>For an emergency, call Dr. Rajpal directly.</p><a className="text-link" href={tel()}><Icon name="phone" size={19}/>{PHONE_DISPLAY}</a></div>
        </header>
        <nav className="service-menu" aria-label="Go to service">
          {services.map(s=><Link key={s.id} to={'/services/#'+s.id} lang="mai" aria-current={mounted && hash==='#'+s.id?'location':undefined}>{s.mai}</Link>)}
        </nav>
        <div className="care-list">
          {services.map(s=><section key={s.id} id={s.id} className={mounted && hash==='#'+s.id?'selected':undefined} tabIndex={-1}>
            <div>
              <Icon name={s.icon} size={44}/>
              <h2><span lang="mai">{s.mai}</span>{s.title}</h2>
            </div>
            <div>
              <p>{s.summary}</p>
              <ul>{s.points.map(item=><li key={item}>{item}</li>)}</ul>
              <a className="text-link" href={wa('Namaste Dr. Rajpal, I need help with '+s.title+'. My animal is ')} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={20}/><span lang="mai">एहि सेवाक विषयमे पुछू</span>
              </a>
            </div>
          </section>)}
        </div>
      </div>
      <Steps />
    </>
  );
}
