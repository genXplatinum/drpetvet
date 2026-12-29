import { useEffect, useState } from 'react';
import { Greeting, Locations } from '../components/Care';
import { site, wa, tel, ui, PHONE_DISPLAY, WA_DISPLAY } from '../data/site';
import Icon from '../components/Icon';

const animals = ['Cow / Buffalo', 'Dog', 'Cat', 'Bird / Poultry', 'Other'];

export default function Contact() {
  const [interactive,setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const [copied,setCopied] = useState('');
  function draft(form) {
    const data = new FormData(form);
    const field = name => String(data.get(name) || '').trim();
    return ['Namaste Dr. Rajpal, I would like to book a home visit.',
      field('name') && 'Name: ' + field('name'), 'Village / area: ' + field('village'),
      'Animal: ' + field('animal'), 'Problem: ' + field('problem'),
      'Preferred time: ' + (field('time') || 'As soon as possible')].filter(Boolean).join('\n');
  }
  async function submit(e) {
    e.preventDefault();
    const message = draft(e.currentTarget);
    if (e.nativeEvent.submitter?.value === 'copy') {
      try { await navigator.clipboard.writeText(message); setCopied('Copied'); }
      catch { setCopied(message); }
    } else {
      window.open(wa(message), '_blank', 'noopener,noreferrer');
    }
  }
  return (
    <>
      <div className="wrap booking section">
        <section>
          <Greeting>सम्पर्क</Greeting>
          <h1 lang="mai">आउ, गप करी</h1>
          <p>Call Dr. Rajpal for an emergency. For a home visit, tell him your village, the animal and what you’ve noticed.</p>
          <div className="numbers">
            <a href={tel()}><Icon name="phone" size={25}/><span lang="mai">{ui.callNow}</span>{PHONE_DISPLAY}</a>
            <a href={wa()} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={25}/><span lang="mai">{ui.bookWa}</span>{WA_DISPLAY}</a>
          </div>
          <p>{site.hours}</p>
          <address>{site.address}</address>
          <a className="text-link" href={site.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
        </section>
        <form id="visit" tabIndex={-1} onSubmit={submit} onInput={()=>setCopied('')}>
          <h2>Request a home visit</h2>
          <p>Review your message in WhatsApp before sending it. Dr. Rajpal will confirm the time.</p>
          <label>Your name <small>(optional)</small><input name="name" autoComplete="name" maxLength="70"/></label>
          <label>Village or area<input name="village" placeholder="e.g. Benipur" required pattern=".*\S.*" maxLength="140"/></label>
          <label>Which animal?
            <select name="animal">{animals.map(a=><option value={a} key={a}>{a}</option>)}</select>
          </label>
          <label>What’s wrong?<textarea name="problem" rows="3" maxLength="700" required
            onInput={e=>e.target.setCustomValidity(e.target.value.trim() ? '' : 'Describe the problem briefly.')}/></label>
          <label>Preferred time <small>(optional)</small><input name="time" maxLength="70" placeholder="e.g. This evening"/></label>
          <div className="send">
            <button className="action" type="submit" disabled={!interactive}><Icon name="whatsapp" size={22}/>Open WhatsApp</button>
            <button type="submit" value="copy" className="text-link" disabled={!interactive}>Copy message</button>
          </div>
          <div role="status">{copied==='Copied' ? 'Message copied.' : copied && <textarea readOnly aria-label="Copy your message" value={copied} rows={6} onFocus={e=>e.target.select()}/>}</div>
        </form>
      </div>
      <Locations/>
    </>
  );
}
