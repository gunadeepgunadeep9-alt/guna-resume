import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#DBEAFE] bg-[#F0F8FF]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#38BDF8] font-display text-xs font-bold tracking-wider text-white"
              >
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-lg font-bold tracking-[0.06em] text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                E T GUNADEEP
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              &ldquo;{PERSONAL_INFO.footerQuote}&rdquo;
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <p className="text-xs font-semibold text-[#0F172A]">Quick Links</p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#475569]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0F172A]">Social Links</p>
              <ul className="mt-3 flex items-center gap-4 text-sm text-[#475569]">
                <li>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB]"
                  >
                    <Github className="h-4 w-4 text-[#2563EB]" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB]"
                  >
                    <Linkedin className="h-4 w-4 text-[#2563EB]" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB]"
                  >
                    <Mail className="h-4 w-4 text-[#2563EB]" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#DBEAFE] pt-6 text-xs text-[#64748B]">
          <p>© 2026 E T Gunadeep. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
