import { useState } from 'react';
import { siteContent } from '../../content/site';
import { Section } from '../ui/Section';
import { Heading } from '../ui/Heading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function GetInvolved() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    interests: [] as string[],
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // TODO: Replace mailto with actual form submission backend (e.g. Formspree, Netlify Forms)
      // Example for Netlify: fetch('/', { method: 'POST', body: new FormData(e.target) })
      
      const subject = encodeURIComponent("Volunteer Sign-Up: Lochside Environmental");
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Location: ${formData.location}\n` +
        `Interests: ${formData.interests.join(", ")}\n\n` +
        `Message:\n${formData.message}`
      );
      
      window.location.href = `mailto:${siteContent.getInvolved.form.emailTo}?subject=${subject}&body=${body}`;
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <Section treatment="pine" id="get-involved">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[80px]">
        
        <div>
          <Reveal>
            <Heading level={2} className="mb-[30px] md:mb-[40px] text-white">
              {siteContent.getInvolved.headingPre} <strong>{siteContent.getInvolved.headingStrong}</strong>
            </Heading>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-white rounded-[5px] p-[30px] md:p-[40px] shadow-[var(--shadow-lg)]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]" noValidate>
                <div>
                  <label htmlFor="name" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] mb-[5px]">
                    Name <span className="text-[var(--color-error)]">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full h-[50px] border border-[var(--color-neutral-300)] rounded-[2px] px-[15px] text-[var(--color-secondary)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(42,126,160,0.5)] focus:border-[var(--color-primary)] transition-shadow"
                  />
                  {errors.name && <p id="name-error" className="text-[var(--color-error)] text-[12px] mt-[5px]" role="alert">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] mb-[5px]">
                    Email <span className="text-[var(--color-error)]">*</span>
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full h-[50px] border border-[var(--color-neutral-300)] rounded-[2px] px-[15px] text-[var(--color-secondary)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(42,126,160,0.5)] focus:border-[var(--color-primary)] transition-shadow"
                  />
                  {errors.email && <p id="email-error" className="text-[var(--color-error)] text-[12px] mt-[5px]" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="location" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] mb-[5px]">
                    Location / Area
                  </label>
                  <input 
                    type="text" 
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full h-[50px] border border-[var(--color-neutral-300)] rounded-[2px] px-[15px] text-[var(--color-secondary)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(42,126,160,0.5)] focus:border-[var(--color-primary)] transition-shadow"
                  />
                </div>

                <div>
                  <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] mb-[10px]">
                    What interests you?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
                    {siteContent.getInvolved.form.interests.map(interest => (
                      <label key={interest} className="flex items-center gap-[10px] cursor-pointer group">
                        <div className="relative w-[20px] h-[20px] border border-[var(--color-neutral-300)] rounded-[2px] flex-shrink-0 group-hover:border-[var(--color-primary)] transition-colors">
                          <input 
                            type="checkbox" 
                            className="absolute opacity-0 w-0 h-0"
                            checked={formData.interests.includes(interest)}
                            onChange={() => handleInterestToggle(interest)}
                          />
                          {formData.interests.includes(interest) && (
                            <div className="absolute inset-0 bg-[var(--color-primary)] flex items-center justify-center">
                              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <span className="text-[14px] text-[var(--color-secondary)]">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-secondary)] mb-[5px]">
                    Message
                  </label>
                  <textarea 
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full border border-[var(--color-neutral-300)] rounded-[2px] p-[15px] text-[var(--color-secondary)] focus:outline-none focus:ring-[3px] focus:ring-[rgba(42,126,160,0.5)] focus:border-[var(--color-primary)] transition-shadow resize-y"
                  />
                </div>

                <div className="mt-[10px]">
                  <Button type="submit" className="w-full sm:w-auto">Submit</Button>
                </div>

                {/* Success Message Live Region */}
                <div aria-live="polite" className="mt-[10px]">
                  {isSubmitted && (
                    <div className="p-[15px] bg-[var(--color-neutral-50)] border-l-[4px] border-[var(--color-success)] text-[var(--color-secondary)] text-[14px] rounded-r-[2px]">
                      Opening your email client to send the registration. Thank you!
                    </div>
                  )}
                </div>

              </form>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center">
          <Reveal delay={0.2}>
            <div className="mb-[40px] hidden lg:block w-full aspect-[3/2] rounded-[5px] overflow-hidden relative shadow-[var(--shadow-lg)]">
              <img 
                src="/img/getinvolved-volunteers.jpg" 
                alt="Volunteers at a sign-up table by a loch" 
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
          
          <Reveal delay={0.3}>
            <div className="bg-[var(--color-pine-dark)] p-[30px] rounded-[5px] border border-white/10">
              <Heading level={4} className="text-white mb-[15px]">
                {siteContent.getInvolved.alternative.heading}
              </Heading>
              <p className="text-[16px] leading-[1.45] text-white/90 mb-[20px]">
                {siteContent.getInvolved.alternative.text}
              </p>
              <div className="flex flex-col gap-[10px]">
                <a href={`mailto:${siteContent.getInvolved.alternative.email}`} className="text-white text-[16px] font-semibold hover:text-[var(--color-primary-light)] transition-colors inline-flex items-center">
                  {siteContent.getInvolved.alternative.email}
                </a>
                <a href={siteContent.getInvolved.alternative.tiktok} target="_blank" rel="noopener noreferrer" className="text-white text-[16px] font-semibold hover:text-[var(--color-primary-light)] transition-colors inline-flex items-center">
                  Follow on TikTok
                </a>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </Section>
  );
}
