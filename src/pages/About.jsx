import { doctor, doctorGallery, faqs, stats, site } from '../data/site';
import { ContactLinks, Greeting } from '../components/Care';

export default function About() {
  return (
    <>
      <section className="wrap portrait profile section">
        <div>
          <Greeting>हमरा सभक परिचय</Greeting>
          <h1>{doctor.name}</h1>
          <p lang="mai" className="second-title">{doctor.nameMai}</p>
          <p>{doctor.role}</p>
          <p>Dr. Rajpal grew up around cattle and farms. In many families here, a cow provides both the milk on the table and the money that pays the bills.</p>
          <p>He started Petvet Care in Sundarpur, Darbhanga. His rounds take him from cattle sheds to family homes across Mithila, often to see an animal that would be difficult to take to a clinic.</p>
          <ContactLinks />
        </div>
        <figure className="photo">
          <img src={doctor.photo} width="800" height="1067" fetchPriority="high" alt={doctor.name}/>
        </figure>
      </section>
      <figure className="doctor-band quotation">
        <blockquote lang="mai">“{doctor.quoteMai}”</blockquote>
        <p>{doctor.quote}</p>
        <figcaption>{doctor.name}</figcaption>
      </figure>
      <section className="wrap album section">
        <Greeting>{doctor.headlineMai}</Greeting>
        <h2>Dr. Rajpal in person</h2>
        <div className="pictures">
          {[0,1,3].map(i=><img key={i} src={'/'+doctorGallery[i].src.replace('.jpg','.webp')} alt={doctorGallery[i].alt}
            loading="lazy" decoding="async" width="800" height="1067"/>)}
        </div>
        <div className="totals">{stats.map(stat=><p key={stat.label}><strong>{stat.value}</strong><span lang="mai">{stat.mai}</span>{stat.label}</p>)}</div>
      </section>
      <section className="wrap reasons section">
        <div><Greeting>{site.bhar}</Greeting><h2>Common questions</h2></div>
        <div className="questions">{faqs.map((f,i)=><details key={f.q} open={i===0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
    </>
  );
}
