import { emails, socials } from "./socials";
import { Icon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-contact">
          <p className="footer-heading">Get in touch</p>
          <ul className="footer-emails">
            {emails.map((email) => (
              <li key={email.address}>
                <a href={`mailto:${email.address}`}>{email.address}</a>
                <span>{email.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="footer-socials">
          {socials.map((social) => (
            <li key={social.name}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <Icon name={social.icon} />
                <span>{social.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer-note">Anay Vaidya, {new Date().getFullYear()}.</p>
    </footer>
  );
}
