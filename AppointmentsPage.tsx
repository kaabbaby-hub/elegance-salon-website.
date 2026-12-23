import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ALL_SERVICE_NAMES } from '../data/services';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface BookingFormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const TIME_SLOTS = [
  'Morning (Please confirm opening time)',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
  '8:00 PM – 10:00 PM',
  '10:00 PM – 11:00 PM',
];

function getTodayIso(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentsPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';

  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    service: ALL_SERVICE_NAMES.includes(preselectedService) ? preselectedService : 'Haircut',
    date: getTodayIso(),
    time: TIME_SLOTS[3],
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  usePageMeta(
    'Appointments | Elegance Salon, Hyderabad',
    'Send an appointment enquiry to Elegance Salon in Gudimalkapur, Hyderabad via our booking form or WhatsApp. Slots are confirmed directly by the salon.',
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select your desired service.';
    }
    if (!form.date) {
      nextErrors.date = 'Please choose a preferred date.';
    }
    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time window.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedDate = new Date(`${form.date}T00:00:00`).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const lines = [
      'Hello Elegance Salon,',
      'I would like to enquire about booking an appointment:',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Preferred Date: ${formattedDate}`,
      `Preferred Time: ${form.time}`,
      ...(form.message.trim() ? [`Message: ${form.message.trim()}`] : []),
      '',
      'Please confirm availability and pricing. Thank you.',
    ];

    setSubmittedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappPreparedUrl = submittedMessage ? buildWhatsAppUrl(submittedMessage) : BUSINESS.whatsappHref;

  return (
    <div className="bg-[#0C0C0C] pt-[74px]">
      {/* Page Header */}
      <section className="border-b border-[#F5F1E9]/10 bg-[#151515] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C5A16E] uppercase">
              Appointments &amp; Enquiries
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.06] font-medium text-[#F5F1E9]">
              Request Your Visit
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A4]">
              Complete the enquiry form below to prepare a pre-filled WhatsApp message, or contact
              Elegance Salon directly. Appointments are not confirmed automatically until verified
              by the salon.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          {/* Form / Prepared WhatsApp Confirmation */}
          <div className="lg:col-span-7">
            {!submittedMessage ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-[#F5F1E9]/12 bg-[#151515] p-7 sm:p-10"
              >
                <div className="border-b border-[#F5F1E9]/10 pb-5">
                  <h2 className="font-serif text-3xl font-medium text-[#F5F1E9]">
                    Appointment Enquiry Form
                  </h2>
                  <p className="mt-1.5 text-sm text-[#B8B0A4]">
                    Fill in your preferences to prepare a direct WhatsApp enquiry.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                    >
                      Customer Name <span className="text-[#C5A16E]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      autoComplete="name"
                      className={`mt-2 w-full border bg-[#0C0C0C] px-4 py-3 text-sm text-[#F5F1E9] placeholder-[#8D8579] transition-colors focus:border-[#B58A56] ${
                        errors.name ? 'border-[#D97757]' : 'border-[#F5F1E9]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#E5987C]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                    >
                      Phone Number <span className="text-[#C5A16E]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 XXXXX XXXXX"
                      autoComplete="tel"
                      className={`mt-2 w-full border bg-[#0C0C0C] px-4 py-3 text-sm tabular-nums text-[#F5F1E9] placeholder-[#8D8579] transition-colors focus:border-[#B58A56] ${
                        errors.phone ? 'border-[#D97757]' : 'border-[#F5F1E9]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#E5987C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                  >
                    Desired Service <span className="text-[#C5A16E]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="mt-2 w-full border border-[#F5F1E9]/18 bg-[#0C0C0C] px-4 py-3 text-sm text-[#F5F1E9] transition-colors focus:border-[#B58A56]"
                  >
                    <option value="Multiple Services / Consultation">
                      Multiple Services / Consultation
                    </option>
                    {ALL_SERVICE_NAMES.map((serviceName) => (
                      <option key={serviceName} value={serviceName}>
                        {serviceName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C5A16E]" strokeWidth={1.7} />
                      <span>
                        Preferred Date <span className="text-[#C5A16E]">*</span>
                      </span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      value={form.date}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, date: e.target.value }));
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className={`mt-2 w-full border bg-[#0C0C0C] px-4 py-3 text-sm tabular-nums text-[#F5F1E9] transition-colors focus:border-[#B58A56] ${
                        errors.date ? 'border-[#D97757]' : 'border-[#F5F1E9]/18'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-[#E5987C]" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#C5A16E]" strokeWidth={1.7} />
                      <span>
                        Preferred Time <span className="text-[#C5A16E]">*</span>
                      </span>
                    </label>
                    <select
                      id="booking-time"
                      value={form.time}
                      onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                      className="mt-2 w-full border border-[#F5F1E9]/18 bg-[#0C0C0C] px-4 py-3 text-sm text-[#F5F1E9] transition-colors focus:border-[#B58A56]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share styling preferences, questions about pricing, or preferred barber notes..."
                    className="mt-2 w-full resize-y border border-[#F5F1E9]/18 bg-[#0C0C0C] px-4 py-3 text-sm text-[#F5F1E9] placeholder-[#8D8579] transition-colors focus:border-[#B58A56]"
                  />
                </div>

                <div className="border border-[#F5F1E9]/10 bg-[#0C0C0C] px-4 py-3.5 text-xs leading-relaxed text-[#B8B0A4]">
                  Submitting prepares a WhatsApp message with your details. No automated booking is
                  created — Elegance Salon will confirm availability directly with you.
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[#B58A56] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors duration-200 hover:bg-[#C5A16E]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  <span>Prepare WhatsApp Enquiry</span>
                </button>
              </form>
            ) : (
              <div className="border border-[#B58A56]/50 bg-[#151515] p-7 sm:p-10">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A16E] uppercase">
                  Enquiry Ready to Send
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#F5F1E9]">
                  Please Send Via WhatsApp to Complete
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                  Your appointment is <strong className="font-semibold text-[#F5F1E9]">not confirmed yet</strong>.
                  Tap the button below to open WhatsApp with your pre-filled enquiry. Elegance
                  Salon will review your request and confirm slot availability directly.
                </p>

                <pre className="mt-6 overflow-x-auto whitespace-pre-wrap border border-[#F5F1E9]/12 bg-[#0C0C0C] p-5 font-sans text-sm leading-relaxed text-[#F5F1E9]/90">
                  {submittedMessage}
                </pre>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappPreparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#B58A56] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    <span>Open WhatsApp Enquiry</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 border border-[#F5F1E9]/25 px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#C5A16E]" strokeWidth={1.8} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.7} />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#B8B0A4] uppercase transition-colors hover:text-[#F5F1E9]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Edit Enquiry Details</span>
                </button>
              </div>
            )}
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="border border-[#B58A56]/35 bg-[#151515] p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A16E] uppercase">
                Direct WhatsApp
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#F5F1E9]">
                Prefer a Quick Message?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                Reach Elegance Salon straight on WhatsApp to ask about today&apos;s availability or
                service pricing.
              </p>

              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 bg-[#B58A56] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C0C0C] uppercase transition-colors hover:bg-[#C5A16E]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="mt-3 inline-flex w-full items-center justify-center gap-2.5 border border-[#F5F1E9]/20 px-6 py-3.5 text-xs font-semibold tabular-nums tracking-[0.12em] text-[#F5F1E9] uppercase transition-colors hover:border-[#C5A16E] hover:text-[#C5A16E]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.7} />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>

            <div className="space-y-6 border-t border-[#F5F1E9]/12 pt-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  Opening Hours
                </p>
                <p className="mt-2 font-serif text-2xl text-[#F5F1E9]">{BUSINESS.hoursNotice}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8B0A4]">
                  {BUSINESS.hoursDisclaimer}
                </p>
              </div>

              <div className="border-t border-[#F5F1E9]/10 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  Location
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F1E9]/90">
                  {BUSINESS.address.full}
                </p>
              </div>

              <div className="border-t border-[#F5F1E9]/10 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A16E] uppercase">
                  Pricing Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B0A4]">
                  Contact us for pricing and availability prior to your appointment.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
