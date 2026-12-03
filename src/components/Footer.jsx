import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/contacts";

const YEAR = new Date().getFullYear();

const links = [
  { label: "GitHub", href: profile.github, icon: FiGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FiLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: FiMail },
];

function Footer() {
  return (
    <footer className="relative border-t border-edge/70 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm text-ink">
            fachri<span className="text-accent">_</span>
          </p>
          <p className="mt-1 text-xs text-faint">
            © {YEAR} {profile.name}
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs text-faint md:items-end">
          <p className="font-mono">Built with React 19, Vite 8, Tailwind v4</p>
          <p>
            {profile.education.school}, {profile.location}
          </p>
        </div>

        <ul className="flex items-center gap-1">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-edge/80 text-mute transition-all duration-300 hover:-translate-y-0.5 hover:border-glow/60 hover:text-glow"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
