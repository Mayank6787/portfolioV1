import { useState } from 'react';
import axios from 'axios';
import SplitTextReveal from './SplitTextReveal';
import RollButton from './RollButton';

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', message: '' });
    setFieldErrors({});

    try {
      const { data } = await axios.post('/api/contact', formData);
      setStatus({
        type: 'success',
        message: data.message || 'Message received. Thank you for reaching out.',
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      const responseData = error.response?.data;
      if (responseData?.errors) {
        setFieldErrors(responseData.errors);
      }
      setStatus({
        type: 'error',
        message:
          responseData?.message ||
          'Something went wrong while sending your message. Please try again.',
      });
    }
  };

  const inputBase =
    'w-full bg-transparent border border-navy px-4 py-3.5 text-sm md:text-base text-navy placeholder:text-navy/55 focus:outline-none focus:bg-navy/[0.04] transition-colors';

  return (
<section id="contact" className="w-full px-6 py-24 md:px-10 md:py-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="block text-xs md:text-sm uppercase tracking-widest text-navy font-medium mb-6">
            CONTACT
          </span>
          <SplitTextReveal
            as="h2"
            text={['START A', 'CONVERSATION']}
            triggerOnScroll
            className="font-display uppercase text-navy text-section-display tracking-tight mb-6"
          />
          <p className="font-serif italic text-2xl md:text-3xl text-offwhite leading-snug max-w-md">
            Have a project in mind, a role to discuss, or simply want to say hello?
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-6">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              NAME
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputBase}
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              EMAIL
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputBase}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs uppercase tracking-widest text-navy font-medium mb-2"
            >
              MESSAGE
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or inquiry..."
              className={`${inputBase} resize-y`}
            />
            {fieldErrors.message && (
              <p className="mt-1.5 text-xs uppercase tracking-wider text-offwhite">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {status.message && (
            <div
              role="status"
              className={`border px-4 py-3 text-xs md:text-sm uppercase tracking-wider ${
                status.type === 'success'
                  ? 'border-navy bg-navy text-offwhite'
                  : 'border-navy bg-offwhite/15 text-navy'
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="pt-2">
            <RollButton
              type="submit"
              disabled={status.type === 'loading'}
              className="px-8 py-3"
            >
              {status.type === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
            </RollButton>
          </div>
        </form>
      </div>
    </section>
  );
}
