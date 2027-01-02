import { site } from '@/config/site';
import classes from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={classes.footer}>
      <div className={classes.container}>
        <div className={classes.groups}>
          <nav className={classes.group} aria-label="Contact">
            <h2 className={classes.heading}>Contact</h2>
            <ul>
              {site.footer.contact.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noopener">
                    {item.name}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={classes.group}>
            <h2 className={classes.heading}>Hiring</h2>
            <ul>
              <li>Resume</li>
            </ul>
          </div>
          <div className={classes.group}>
            <h2 className={classes.heading}>Roles</h2>
            <ul>
              <li>Design Engineer</li>
            </ul>
          </div>
        </div>
        <p className={classes.copy}>Copyright © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
