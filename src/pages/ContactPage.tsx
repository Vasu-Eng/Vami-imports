import { FormEvent, useEffect, useState } from 'react';
import { MapPin, Mail, Phone, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { ProductCategoryId } from '../types';
import { CORPORATE_CONTACT } from '../data/catalog';

interface ContactPageProps {
  initialCategory?: ProductCategoryId;
  initialProductNote?: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  'food-grocery': 'Food & Grocery',
  beverages: 'Beverages',
  'functional-ingredients': 'Functional Food Ingredients',
  'processed-food': 'Processed Food',
  'specialty-ingredients': 'Specialty Ingredients',
  'bulk-ingredients': 'Bulk Food Ingredients',
};

const CATEGORY_OPTION_MAP: Record<Exclude<ProductCategoryId, 'all'>, string> = {
  'food-grocery': 'food-grocery',
  beverages: 'beverages',
  functional: 'functional-ingredients',
  processed: 'processed-food',
  specialty: 'specialty-ingredients',
};

export function ContactPage({ initialCategory, initialProductNote }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialCategory && initialCategory !== 'all') {
      setCategory(CATEGORY_OPTION_MAP[initialCategory] ?? '');
    }
    if (initialProductNote) {
      setDetails(
        `Requesting wholesale specifications, MOQ, and landed pricing for: ${initialProductNote}.`
      );
    }
  }, [initialCategory, initialProductNote]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sentRef = params.get('sent');
    if (sentRef && /^VM-\d{6}$/.test(sentRef)) {
      setSubmittedRef(sentRef);
      window.history.replaceState({}, '', window.location.pathname);
    }
    // If the visitor comes back with the browser's Back button, don't leave the button stuck on "Sending…".
    const resetOnShow = () => setIsSubmitting(false);
    window.addEventListener('pageshow', resetOnShow);
    return () => window.removeEventListener('pageshow', resetOnShow);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (!fullName.trim() || !companyName.trim()) {
      setFormError('Please provide both your full name and company name.');
      return;
    }
    if (!emailValid) {
      setFormError('Please enter a valid business email address.');
      return;
    }
    if (phoneDigits.length < 7) {
      setFormError('Please enter a valid telephone number including country or area code.');
      return;
    }
    if (!category) {
      setFormError('Please select a product category of interest.');
      return;
    }
    if (details.trim().length < 10) {
      setFormError('Please include brief specification or volume requirements in your inquiry.');
      return;
    }

    const referenceCode = `VM-${String(Date.now()).slice(-6)}`;
    const categoryLabel = CATEGORY_LABELS[category] ?? category;
    const subject = `New Business Inquiry ${referenceCode} – ${companyName.trim()} (${categoryLabel})`;

    setIsSubmitting(true);
    const fields: Record<string, string> = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _next: `${window.location.origin}/contact?sent=${referenceCode}`,
      Reference: referenceCode,
      Name: fullName.trim(),
      Company: companyName.trim(),
      email: trimmedEmail,
      Phone: trimmedPhone,
      Category: categoryLabel,
      Requirements: details.trim(),
    };
    const postForm = document.createElement('form');
    postForm.method = 'POST';
    postForm.action = `https://formsubmit.co/${CORPORATE_CONTACT.email}`;
    postForm.style.display = 'none';
    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      postForm.appendChild(input);
    });
    document.body.appendChild(postForm);
    postForm.submit();
    // Safety net: if the page hasn't moved on after 15s, re-enable the button.
    window.setTimeout(() => {
      setIsSubmitting(false);
      postForm.remove();
    }, 15000);
  };

  return (
    <div className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Corporate Contact Information */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-primary">
                  B2B Trade Inquiries
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Partner With Vamiimports.
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Connect with our international sourcing and distribution team for wholesale pricing, product
                specifications, and supply partnerships.
              </p>
            </div>

            <div className="p-8 rounded bg-primary text-on-primary flex flex-col gap-6">
              <h2 className="font-headline text-headline-sm text-on-primary">Corporate Offices</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    Registered Office
                  </span>
                  <span className="font-body text-body-md text-on-primary/90">
                    {CORPORATE_CONTACT.headquarters}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    Trade Desk Email
                  </span>
                  <a
                    href={`mailto:${CORPORATE_CONTACT.email}`}
                    className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors"
                  >
                    {CORPORATE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    Direct Telephone
                  </span>
                  <span className="font-body text-body-md text-on-primary/90 tabular-nums">
                    {CORPORATE_CONTACT.phone}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-on-primary/15">
                <Clock className="w-5 h-5 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    Business Hours
                  </span>
                  <span className="font-body text-body-sm text-on-primary/80">
                    {CORPORATE_CONTACT.hours}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: B2B Inquiry Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded p-6 sm:p-10">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">Business Inquiry Form</h2>
            <p className="font-body text-body-md text-on-surface-variant mb-8">
              Provide your organization details and product requirements below.
            </p>

            {submittedRef && (
              <div
                className="mb-6 p-4 rounded-sm bg-primary-container border border-primary text-on-primary-container flex items-start gap-3"
                role="status"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-md">
                  Thank you — inquiry{' '}
                  <span className="font-semibold tabular-nums">{submittedRef}</span> has been sent to our trade
                  desk. We'll get back to you within one business day.
                </p>
              </div>
            )}

            {formError && (
              <div
                className="mb-6 p-4 rounded-sm bg-red-50 border border-error text-error flex items-start gap-3"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-md">{formError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Company Name</span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter your company name"
                  className="w-full px-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Business Email</span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-11 pr-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Phone Number</span>
                <div className="relative flex items-center">
                  <Phone
                    className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-11 pr-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Product Category of Interest
                </span>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="">Select a product category</option>
                  <option value="food-grocery">Food &amp; Grocery</option>
                  <option value="beverages">Beverages</option>
                  <option value="functional-ingredients">Functional Food Ingredients</option>
                  <option value="processed-food">Processed Food</option>
                  <option value="specialty-ingredients">Specialty Ingredients</option>
                  <option value="bulk-ingredients">Bulk Food Ingredients</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Inquiry Details</span>
                <textarea
                  rows={5}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share product specifications, estimated order volume, target delivery port or market, and packaging preferences."
                  className="w-full px-4 py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant/70 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  {isSubmitting ? 'Sending…' : 'Submit Business Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
