import { Link } from 'react-router-dom';
import { ContactLinks, Greeting, Locations, ServiceList, Steps } from '../components/Care';
import Courtyard from '../components/Courtyard';
import Icon from '../components/Icon';
import { site, doctor, ui, why } from '../data/site';

export default function Home() {
  return (
    <>
      <section className="wrap angna">
        <div className="welcome">
          <Greeting>{site.greeting}</Greeting>
          <h1 lang="mai">{site.tagline.split(', ')[0]},<br/>{site.tagline.split(', ')[1]}</h1>
          <p className="english">The vet who comes to your courtyard.</p>
          <p className="intro">{site.doctor} visits homes and farms across Darbhanga to care for cattle, dogs, cats and birds.</p>
          <ContactLinks />
        </div>
        <figure className="painting">
          <img alt="A cow greets a puppy under a peacock’s tree in a Mithila courtyard" width="1402" height="1122"
            src="/angna-800.webp" srcSet="/angna-480.webp 480w, /angna-800.webp 800w, /angna-1402.webp 1402w"
            sizes="(max-width:760px) 90vw, (min-width:1540px) 740px, 48vw" fetchPriority="high" />
        </figure>
      </section>
      <div className="practical">
        <div className="wrap facts">
          <div><Icon name="location" size={31}/><p><span>Home visits</span>Darbhanga &amp; nearby villages</p></div>
          <div><Icon name="clock" size={30}/><p><span>Every day</span>7 am to 9 pm</p></div>
          <div><Icon name="phone" size={29}/><p><span lang="mai">आपातकालीन सेवा</span>Emergency calls, day or night</p></div>
        </div>
      </div>
      <ServiceList />
      <section className="doctor-band">
        <div className="wrap portrait section">
          <figure className="photo">
            <img alt="Dr. Rajpal Singh beside a dog in the courtyard" src="/About/12.webp" width="800" height="1066" loading="lazy" />
          </figure>
          <div>
            <Greeting>हमरा सभक परिचय</Greeting>
            <h2>{doctor.name}</h2>
            <p lang="mai" className="second-title">{site.bhar}</p>
            <p>Dr. Rajpal grew up around cattle. He founded Petvet Care in Sundarpur so that families could call a vet to their own courtyard, even for an animal too large to move.</p>
            <Link className="text-link" to="/about"><span lang="mai">{ui.readStory}</span> <Icon name="arrow" size={20}/></Link>
          </div>
        </div>
      </section>
      <section className="wrap reasons section">
        <div>
          <Greeting>घर पर सेवा किएक?</Greeting>
          <h2>Why a home visit?</h2>
          <Courtyard/>
        </div>
        <div className="questions">
          {why.map((item,i)=><details key={item.title} open={i===0}>
            <summary><span><span lang="mai">{item.mai}</span>{item.title}</span></summary>
            <p>{item.body}</p>
          </details>)}
        </div>
      </section>
      <Steps/>
      <Locations/>
    </>
  );
}
