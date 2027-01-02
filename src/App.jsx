import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={
          <section className="wrap section">
            <h1>Page not found</h1>
            <p><Link className="text-link" to="/">Petvet Care home</Link></p>
            <Link className="text-link" to="/contact/">Book a home visit</Link>
          </section>
        } />
      </Route>
    </Routes>
  );
}
