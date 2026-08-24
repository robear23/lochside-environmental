import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';

export function Footer() {
  return (
    <Section treatment="dark" className="pb-0 md:pb-0 lg:pb-0 pt-[60px] md:pt-[80px]" containerClassName="max-w-none px-0 md:px-0">
      <div className="max-w-[1180px] mx-auto px-[20px] md:px-[40px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[40px] mb-[60px]">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-[15px] mb-[20px]">
              <img src="/logo.jpg" alt="Logo" className="w-[40px] h-[40px] rounded-full object-cover grayscale opacity-80" />
              <span className="font-sans font-semibold text-[16px] uppercase tracking-normal text-white">
                {siteContent.header.logoText}
              </span>
            </div>
          </div>

          <div className="md:col-span-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-neutral-400)] mb-[20px]">
              Quick Links
            </span>
            <ul className="flex flex-col gap-[15px]">
              {siteContent.header.links.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-white hover:text-[var(--color-link-on-dark)] transition-colors text-[16px]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-neutral-400)] mb-[20px]">
              Contact
            </span>
            <ul className="flex flex-col gap-[15px]">
              <li>
                <a href={`mailto:${siteContent.footer.email}`} className="text-white hover:text-[var(--color-link-on-dark)] transition-colors text-[16px]">
                  {siteContent.footer.email}
                </a>
              </li>
              <li>
                <a href={siteContent.footer.tiktok} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--color-link-on-dark)] transition-colors text-[16px]">
                  Follow on TikTok
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <p className="text-[var(--color-neutral-300)] text-[14px] leading-[1.45]">
              {siteContent.footer.mission}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-[20px]">
        <div className="max-w-[1180px] mx-auto px-[20px] md:px-[40px] flex flex-col md:flex-row justify-between items-center gap-[20px]">
          <span className="text-[var(--color-neutral-400)] text-[14px]">
            {siteContent.footer.copyright}
          </span>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white hover:text-[var(--color-link-on-dark)] transition-colors flex items-center gap-[10px] text-[14px] uppercase tracking-[0.08em] font-semibold"
          >
            Back to Top
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </Section>
  );
}
