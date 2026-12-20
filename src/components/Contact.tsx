import {useEffect, useState, type FormEvent} from 'react';
import {motion} from 'framer-motion';
import {
  AlertCircle,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {portfolioConfig, type SocialLink} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';
import {MagneticButton} from './MagneticButton';

interface ContactProps {
  prefilledSubject?: string;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | {status: 'idle'}
  | {status: 'submitting'}
  | {status: 'sent'}
  | {status: 'error'; message: string}
  | {status: 'unconfigured'};

const SOCIAL_ICONS: Record<SocialLink['platform'], typeof Mail> = {
  email: Mail,
  whatsapp: MessageCircle,
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
};

export function Contact({prefilledSubject = ''}: ContactProps) {
  const {language, isRTL} = useLanguage();
  const copy = portfolioConfig.locales[language].contact;
  const f = copy.form;
  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({status: 'idle'});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setValues((prev) => ({...prev, subject: prefilledSubject}));
      setErrors((prev) => ({...prev, subject: undefined}));
    }
  }, [prefilledSubject]);

  const validateForm = (v: FormValues): FormErrors => {
    const errs: FormErrors = {};
    if (v.name.trim().length < 2) {
      errs.name = f.errors.name;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(v.email.trim())) {
      errs.email = f.errors.email;
    }
    if (v.subject.trim().length < 3) {
      errs.subject = f.errors.subject;
    }
    if (v.message.trim().length < 15) {
      errs.message = f.errors.message;
    }
    return errs;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({status: 'idle'});
    }
  };

  const formattedMessage = `${f.nameLabel}: ${values.name.trim()}\n${f.emailLabel}: ${values.email.trim()}\n${f.subjectLabel}: ${values.subject.trim()}\n\n${values.message.trim()}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = portfolioConfig.contact.formEndpoint.trim();
    if (!endpoint) {
      setSubmitState({status: 'unconfigured'});
      return;
    }

    setSubmitState({status: 'submitting'});
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Submission returned HTTP ${response.status}`);
      }

      setSubmitState({status: 'sent'});
      setValues({name: '', email: '', subject: '', message: ''});
    } catch {
      setSubmitState({
        status: 'error',
        message: f.errorMessage,
      });
    }
  };

  const recipientEmail = portfolioConfig.contact.recipientEmail.trim();
  const mailtoHref = recipientEmail
    ? `mailto:${recipientEmail}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(formattedMessage)}`
    : '';

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.07] bg-[#111111] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 h-[420px] w-[420px] rounded-full bg-[#E50914]/[0.09] blur-[130px] ${
          isRTL ? 'left-0' : 'right-0'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Info Column */}
          <motion.div
            key={`contact-head-${language}`}
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="rtl-reset-tracking mb-3 font-mono text-xs font-medium tracking-[0.22em] text-[#FF2A2A] uppercase">
              {copy.kicker}
            </p>
            <h2
              className={`font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold tracking-[-0.025em] text-white ${
                isRTL ? 'leading-[1.2] tracking-normal' : 'leading-[1.06]'
              }`}
            >
              <span className="block">{copy.titleLines[0]}</span>
              <span className="block text-[#FF2A2A]">{copy.titleLines[1]}</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-[1.78] text-[#A1A1AA]">
              {copy.subtitle}
            </p>

            {/* Editable Social & Contact Links */}
            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {portfolioConfig.contact.socialLinks.map((item) => {
                const Icon = SOCIAL_ICONS[item.platform];
                const isLinked = Boolean(item.url && item.url !== '#');
                const content = (
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Icon className="h-[18px] w-[18px] shrink-0 text-[#E50914]" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">
                          {item.label[language]}
                        </p>
                        <p className="truncate font-mono text-xs text-[#A1A1AA]">
                          {item.handle[language]}
                        </p>
                      </div>
                    </div>
                    {isLinked ? (
                      <ExternalArrow
                        className={`h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:text-white ${
                          isRTL
                            ? 'group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                            : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`}
                      />
                    ) : (
                      <span className="rtl-reset-tracking shrink-0 font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                        {copy.editableBadge}
                      </span>
                    )}
                  </div>
                );

                return isLinked ? (
                  <a
                    key={item.platform}
                    href={item.url}
                    target={item.platform === 'email' ? undefined : '_blank'}
                    rel={item.platform === 'email' ? undefined : 'noopener noreferrer'}
                    className="group block transition-colors hover:bg-white/[0.02]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.platform} className="group">
                    {content}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-lg border border-white/[0.1] bg-[#151515] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="rtl-reset-tracking mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase"
                  >
                    {f.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={f.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`h-12 w-full rounded-sm border bg-[#0d0d0d] px-4 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#E50914] focus:outline-none ${
                      errors.name ? 'border-[#FF2A2A]' : 'border-white/12'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FF6B6B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="rtl-reset-tracking mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase"
                  >
                    {f.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={f.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`h-12 w-full rounded-sm border bg-[#0d0d0d] px-4 text-start text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#E50914] focus:outline-none ${
                      errors.email ? 'border-[#FF2A2A]' : 'border-white/12'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FF6B6B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="rtl-reset-tracking mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase"
                >
                  {f.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder={f.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  className={`h-12 w-full rounded-sm border bg-[#0d0d0d] px-4 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#E50914] focus:outline-none ${
                    errors.subject ? 'border-[#FF2A2A]' : 'border-white/12'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FF6B6B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="rtl-reset-tracking mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] text-[#A1A1AA] uppercase"
                >
                  {f.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={f.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-sm border bg-[#0d0d0d] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-white/30 transition-colors focus:border-[#E50914] focus:outline-none ${
                    errors.message ? 'border-[#FF2A2A]' : 'border-white/12'
                  }`}
                />
                {errors.message && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FF6B6B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-6 rounded-sm border border-[#E50914]/45 bg-[#E50914]/[0.08] p-4 text-sm text-white/90"
                >
                  <p className="font-medium text-white">{f.unconfiguredTitle}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {f.unconfiguredBodyPrefix}{' '}
                    <span dir="ltr" className="inline-block font-mono text-white/80">
                      contact.formEndpoint
                    </span>{' '}
                    {f.unconfiguredBodyMiddle}{' '}
                    <span dir="ltr" className="inline-block font-mono text-white/80">
                      src/config/portfolio.ts
                    </span>
                    . {f.unconfiguredBodySuffix}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex h-9 items-center gap-2 rounded-sm border border-white/20 bg-black/40 px-4 text-xs font-medium text-white transition-colors hover:border-[#E50914] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FF2A2A]" />
                          <span>{f.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{f.copyBtn}</span>
                        </>
                      )}
                    </button>

                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex h-9 items-center gap-2 rounded-sm bg-[#E50914] px-4 text-xs font-medium text-white transition-colors hover:bg-[#FF2A2A]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{f.openEmailBtn}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="mt-6 flex items-center gap-2.5 rounded-sm border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{f.sentMessage}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 flex items-center gap-2.5 rounded-sm border border-[#FF2A2A]/50 bg-[#E50914]/10 p-4 text-sm text-white"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#FF2A2A]" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="rtl-reset-tracking inline-flex h-12 items-center gap-2.5 rounded-sm bg-[#E50914] px-8 text-xs font-semibold tracking-[0.15em] uppercase text-white transition-all duration-200 hover:bg-[#FF2A2A] hover:shadow-[0_0_28px_-4px_rgba(229,9,20,0.65)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    <Send className={`h-3.5 w-3.5 ${isRTL ? '-scale-x-100' : ''}`} />
                    <span>
                      {submitState.status === 'submitting'
                        ? f.submittingBtn
                        : f.submitBtn}
                    </span>
                  </button>
                </MagneticButton>

                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {f.validationNote}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
