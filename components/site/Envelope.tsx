import data from '@/data/portfolio.json';
import { Heart } from './doodles';

/** A little red envelope that floats at the edge of the screen and opens your mail app. */
export default function Envelope() {
  return (
    <a className="envelope" href={`mailto:${data.about.email}`} aria-label={`Email ${data.about.name}`}>
      <span className="envelope-body">
        <Heart />
      </span>
    </a>
  );
}
