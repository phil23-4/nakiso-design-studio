import { useState, type SubmitEvent } from 'react';
import { useSearchParams } from 'react-router';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { useSubmitConsultationMutation } from '@/features/consultation/queries';
import type { ConsultationRequest } from '@/features/consultation/types';

const PROJECT_TYPES = [
  'Residential',
  'Hospitality',
  'Commercial',
  'Bespoke Styling',
  'General Inquiry',
];

export function ConsultationForm() {
  const [searchParams, setSearchParams] = useSearchParams();
  const refProjectId = searchParams.get('project');
  const refProjectTitle = searchParams.get('title');
  const refCategory = searchParams.get('category');

  const initialType =
    refCategory && PROJECT_TYPES.includes(refCategory)
      ? refCategory
      : 'Residential';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(initialType);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState(() =>
    refProjectTitle
      ? `I was inspired by "${refProjectTitle}" and would love to discuss a similar aesthetic for my space.`
      : ''
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const { mutate, isPending, isSuccess, isError, reset } =
    useSubmitConsultationMutation();

  const clearReferenceProject = () => {
    setSearchParams({}, { replace: true });
    setMessage('');
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setValidationError('Please complete your name, email, and project notes.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    const payload: ConsultationRequest = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      projectType,
      preferredDate: preferredDate || undefined,
      message: message.trim(),
      referenceProjectId: refProjectId ?? undefined,
      referenceProjectTitle: refProjectTitle ?? undefined,
      projectLocation: '',
      spaceType: 'Full Home',
      estimatedBudgetRange: '',
      visionNotes: ''
    };

    mutate(payload);
  };

  if (isSuccess) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-terracotta" />
        <h1 className="mt-4 font-editorial text-4xl text-obsidian">
          Inquiry Received
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-umber">
          Thank you, {fullName}. Our studio team will review your consultation
          request
          {refProjectTitle ? ` referencing "${refProjectTitle}"` : ''} and reach
          out within two business days.
        </p>
        <button
          type="button"
          onClick={() => {
            reset();
            setFullName('');
            setEmail('');
            setPhone('');
            setPreferredDate('');
            clearReferenceProject();
          }}
          className="mt-8 border border-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-obsidian hover:text-alabaster"
        >
          Submit Another Inquiry
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-terracotta">
          Begin Your Journey
        </p>
        <h1 className="mt-2 font-editorial text-4xl text-obsidian sm:text-5xl">
          Book a Consultation
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-umber">
          Share a few details about your space and vision, and we will prepare a
          tailored conversation with our design studio.
        </p>
      </div>

      {/* Pre-filled Project Reference Banner */}
      {refProjectTitle && (
        <div className="mb-8 flex items-center justify-between gap-4 border border-clay/60 bg-linen px-4 py-3">
          <div className="flex items-center gap-2.5 text-sm text-obsidian">
            <Sparkles className="h-4 w-4 shrink-0 text-terracotta" />
            <span>
              Inquiring about{' '}
              <strong className="font-medium">{refProjectTitle}</strong>
              {refCategory ? ` (${refCategory})` : ''}
            </span>
          </div>
          <button
            type="button"
            onClick={clearReferenceProject}
            aria-label="Remove project reference"
            className="text-umber transition-colors hover:text-terracotta"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
            >
              Phone (Optional)
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="projectType"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
            >
              Space Type
            </label>
            <select
              id="projectType"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="preferredDate"
              className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
            >
              Preferred Date
            </label>
            <input
              id="preferredDate"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-umber"
          >
            Tell Us About Your Space *
          </label>
          <textarea
            id="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your goals, timeline, and what draws you to Nakiso Design Studio..."
            className="w-full border border-sand bg-alabaster px-3.5 py-2.5 text-sm text-obsidian placeholder:text-clay focus:border-terracotta focus:outline-none"
          />
        </div>

        {validationError && (
          <p role="alert" className="text-sm text-terracotta">
            {validationError}
          </p>
        )}

        {isError && (
          <p role="alert" className="text-sm text-terracotta">
            Something went wrong while submitting your request. Please try again.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="bg-obsidian px-8 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? 'Sending Request...' : 'Request Consultation'}
        </button>
      </form>
    </section>
  );
}