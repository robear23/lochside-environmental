import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { siteContent } from '../../content/site';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Pin/hide logic
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true); // scrolling down past hero
      } else {
        setIsHidden(false); // scrolling up
      }
      
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Handle mobile menu scroll lock and escape key
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleEsc = (e: KeyboardEvent) => e.key === 'Escape' && setMobileMenuOpen(false);
      window.addEventListener('keydown', handleEsc);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleEsc);
      };
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-[2000] bg-white transition-all duration-200 ease-[cubic-bezier(0.645,0.045,0.355,1)]",
          "h-[62px] md:h-[75px]",
          isScrolled ? "shadow-[var(--shadow-md)]" : "",
          isHidden && !mobileMenuOpen ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div className="max-w-[1180px] mx-auto px-[20px] md:px-[40px] h-full flex items-center justify-between">
          <div className="flex items-center gap-[15px]">
            <img src="/logo.jpg" alt="Lochside Environmental Logo" className="w-[40px] h-[40px] rounded-full object-cover" />
            <span className="hidden sm:block font-sans font-semibold text-[16px] uppercase tracking-normal text-[var(--color-secondary)]">
              {siteContent.header.logoText}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-[30px]">
            {siteContent.header.links.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className="font-sans text-[16px] lg:text-[18px] font-semibold uppercase tracking-normal text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button variant="support" asChild className="ml-[10px]">
              <a href={siteContent.header.supportButton.href}>{siteContent.header.supportButton.label}</a>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-[var(--color-secondary)] p-[5px] -mr-[5px]"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[2010] bg-white transition-transform duration-300 ease-[cubic-bezier(0.645,0.045,0.355,1)] md:hidden flex flex-col",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="h-[62px] px-[20px] flex items-center justify-between border-b border-[var(--color-neutral-200)]">
          <div className="flex items-center gap-[15px]">
            <img src="/logo.jpg" alt="Logo" className="w-[40px] h-[40px] rounded-full object-cover" />
          </div>
          <button 
            className="text-[var(--color-secondary)] p-[5px] -mr-[5px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
        </div>
        <nav className="flex-1 px-[20px] py-[40px] flex flex-col gap-[25px]">
          {siteContent.header.links.map((link, i) => (
            <a 
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "font-sans text-[24px] font-semibold uppercase tracking-normal text-[var(--color-secondary)] transition-transform duration-300 delay-[calc(70ms*var(--i))]",
                mobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-[20px] opacity-0"
              )}
              style={{ "--i": i } as React.CSSProperties}
            >
              {link.label}
            </a>
          ))}
          <div className={cn(
            "mt-[20px] transition-transform duration-300 delay-[calc(70ms*var(--i))]",
            mobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-[20px] opacity-0"
          )} style={{ "--i": siteContent.header.links.length } as React.CSSProperties}>
            <Button variant="support" asChild className="w-full">
              <a href={siteContent.header.supportButton.href} onClick={() => setMobileMenuOpen(false)}>
                {siteContent.header.supportButton.label}
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
