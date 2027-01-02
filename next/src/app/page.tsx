import { ButtonLink } from '@/components/ButtonLink';
import classes from './page.module.css';

const headline = ['I build', 'production AI', 'design systems and', 'mobile apps.'];
const summary = [
  'Since 2018 I have led software',
  'engineering teams to scale and ship',
  'front end systems.',
];

export default function HomePage() {
  return (
    <section className={classes.hero}>
      <div className={classes.intro}>
        <h1 className={classes.headline}>
          {headline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className={classes.summary}>
          {summary.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
      <div className={classes.cta}>
        <ButtonLink href="/about/" className={classes.btn}>
          Latest Work
        </ButtonLink>
        <ButtonLink href="/about/" variant="outline" className={classes.btn}>
          For Recruiters
        </ButtonLink>
      </div>
    </section>
  );
}
