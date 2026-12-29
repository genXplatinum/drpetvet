import { Link } from 'react-router-dom';

// A paw set inside an eight petalled aripan.
export function Mark() {
  return (
    <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      {Array.from({length:8},(_,n) => (
        <g key={n} transform={'rotate('+n*45+' 40 40)'}>
          <path d="M30 18Q29 8 40 1Q51 8 50 18L40 26Z" fill="#d55432" stroke="#542914" strokeWidth="1.8"/>
          <path d="M34 17Q33 11 40 6Q47 11 46 17" fill="#ffc852" stroke="#542914" strokeWidth="1.3"/>
          <circle cx="40" cy="12" r="1.8" fill="#562410"/>
          <circle cx="27.5" cy="9.7" r="2" fill="#275346"/>
        </g>
      ))}
      <circle cx="40" cy="40" r="27" stroke="#522514" strokeWidth="1.7" fill="#fff4d9"/>
      <circle cx="40" cy="40" r="24" fill="#a32f1f" />
      <g fill="#fff6de">
        <path d="M27 49c0-4 8-13 13-13s13 9 13 13c0 9-9 4-13 4s-13 5-13-4Z" />
        <ellipse cx="26" cy="36" rx="3.8" ry="5.5" transform="rotate(-25 26 36)" />
        <ellipse cx="35" cy="29" rx="4" ry="6" transform="rotate(-9 35 29)" />
        <ellipse cx="45" cy="29" rx="4" ry="6" transform="rotate(9 45 29)" />
        <ellipse cx="54" cy="36" rx="3.8" ry="5.5" transform="rotate(25 54 36)" />
      </g>
    </svg>
  );
}
export default function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Petvet Care home">
      <Mark/>
      <span>Petvet Care<small lang="mai">अहाँक अंगना धरि</small></span>
    </Link>
  );
}
