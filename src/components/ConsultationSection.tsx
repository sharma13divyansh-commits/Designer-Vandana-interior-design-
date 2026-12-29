import { useEffect, useState } from 'react';
import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { STUDIO_ASSETS } from '../data/assets';
import { MagneticButton } from './MagneticButton';

interface ConsultationSectionProps {
  preselectedSpace?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  propertyType: string;
  location: string;
  spaceToDesign: string;
  budget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const PROPERTY_TYPES = [
  'Apartment',
  'Independent House',
  'Villa',
  'Commercial Space',
  'Other',
];

const SPACE_OPTIONS = [
  'Complete Home',
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Office',
  'Other',
];

export function ConsultationSection({ preselectedSpace }: ConsultationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    propertyType: '',
    location: '',
    spaceToDesign: '',
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedSpace) return;
    const mapped =
      preselectedSpace.includes('Living')
        ? 'Living Room'
        : preselectedSpace.includes('Bedroom')
          ? 'Bedroom'
          : preselectedSpace.includes('Kitchen')
            ? 'Kitchen'
            : preselectedSpace.includes('Commercial')
              ? 'Office'
              : 'Complete Home';

    setForm((prev) => ({
      ...prev,
      spaceToDesign: mapped,
      message: prev.message || `Enquiring regarding ${preselectedSpace}.`,
    }));
  }, [preselectedSpace]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()+]/g, '');
    if (!cleanPhone || cleanPhone.length < 8 || !/^\d+$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.propertyType) {
      next.propertyType = 'Please select a property type.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter your project location.';
    }
    if (!form.spaceToDesign) {
      next.spaceToDesign = 'Please select the space to be designed.';
    }
    if (!form.budget.trim()) {
      next.budget = 'Please share an approximate project budget.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your project (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const summaryText = [
      `*New Consultation Enquiry — ${STUDIO_CONFIG.brandName}*`,
      ``,
      `*Full Name:* ${form.fullName.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      `*Email:* ${form.email.trim()}`,
      `*Property Type:* ${form.propertyType}`,
      `*Location:* ${form.location.trim()}`,
      `*Space to be Designed:* ${form.spaceToDesign}`,
      `*Approximate Budget:* ${form.budget.trim()}`,
      `*Project Vision:* ${form.message.trim()}`,
    ].join('\n');

    const url = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      summaryText
    )}`;

    setWhatsappUrl(url);
    setSubmittedSummary(summaryText);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary.replace(/\*/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full border-b border-[#1C1814]/25 bg-transparent py-3 text-sm text-[#1C1814] placeholder-[#77716A]/70 transition-colors focus:border-[#A88350] focus:outline-none';

  return (
    <section
      id="contact"
      className="bg-[#EEEAE2] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column + Image */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#A88350]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A88350]">
                Private Consultation
              </span>
            </div>

            <h2 className="font-serif text-4xl font-light leading-[1.1] text-[#1C1814] sm:text-5xl">
              Let&apos;s create a space that feels like{' '}
              <span className="italic text-[#A88350]">you.</span>
            </h2>

            <p className="mt-5 text-sm font-light leading-relaxed text-[#77716A] md:text-base">
              Have a vision for your home or workspace? Tell us about your project and let&apos;s
              begin creating something extraordinary.
            </p>

            <div className="mt-10 hidden overflow-hidden bg-[#1C1814]/5 lg:block">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={STUDIO_ASSETS.serviceKitchen.src}
                  alt={STUDIO_ASSETS.serviceKitchen.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#1C1814]/12 bg-[#FFFFFF] p-7 shadow-sm sm:p-10 md:p-12">
              {submittedSummary && whatsappUrl ? (
                <div className="py-6">
                  <div className="mb-5 flex items-center gap-3 text-[#A88350]">
                    <CheckCircle2 className="h-6 w-6" />
                    <span className="text-xs font-medium uppercase tracking-[0.22em]">
                      WhatsApp Enquiry Prepared
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-light text-[#1C1814]">
                    Continue your consultation on WhatsApp.
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#77716A]">
                    Your project details have been formatted and opened in WhatsApp. If the WhatsApp
                    window did not open automatically, use the button below to send your enquiry
                    directly.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#A88350] bg-[#A88350] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFFFF] transition-colors hover:bg-[#1C1814] hover:border-[#1C1814]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Open WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 border border-[#1C1814]/20 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#1C1814] transition-colors hover:border-[#A88350] hover:text-[#A88350]"
                    >
                      <Copy className="h-4 w-4" />
                      <span>{copied ? 'Copied' : 'Copy Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSummary(null);
                        setWhatsappUrl(null);
                      }}
                      className="px-4 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#77716A] underline underline-offset-4 hover:text-[#1C1814]"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        className={inputBase}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98000 00000"
                        className={inputBase}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Location *
                      </label>
                      <input
                        id="location"
                        type="text"
                        value={form.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="City / Neighbourhood"
                        className={inputBase}
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="propertyType"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Property Type *
                      </label>
                      <select
                        id="propertyType"
                        value={form.propertyType}
                        onChange={(e) => handleChange('propertyType', e.target.value)}
                        className={inputBase}
                      >
                        <option value="">Select property type</option>
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.propertyType && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.propertyType}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="spaceToDesign"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                      >
                        Space to be Designed *
                      </label>
                      <select
                        id="spaceToDesign"
                        value={form.spaceToDesign}
                        onChange={(e) => handleChange('spaceToDesign', e.target.value)}
                        className={inputBase}
                      >
                        <option value="">Select space</option>
                        {SPACE_OPTIONS.map((space) => (
                          <option key={space} value={space}>
                            {space}
                          </option>
                        ))}
                      </select>
                      {errors.spaceToDesign && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.spaceToDesign}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                    >
                      Approximate Project Budget *
                    </label>
                    <input
                      id="budget"
                      type="text"
                      value={form.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      placeholder="e.g., ₹25L – ₹50L or $40,000+"
                      className={inputBase}
                    />
                    {errors.budget && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.budget}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#77716A]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your space, timeline, and design aspirations..."
                      className={`${inputBase} resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-3">
                    <MagneticButton
                      type="submit"
                      className="w-full gap-3 border border-[#A88350] bg-[#A88350] px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#1C1814] hover:border-[#1C1814]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>REQUEST A CONSULTATION</span>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
