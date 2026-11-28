"use client";

import React, { useState } from 'react';

const HomeNewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Submit to newsletter API
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to subscribe');
      }

      // Also redirect to Substack signup
      window.open('https://readinessinstitute.substack.com/subscribe', '_blank');

      setIsSuccess(true);
      setEmail('');
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error('Newsletter signup error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <p className="font-serif text-xl" role="status">
        Thank you. Check your email to confirm your subscription.
      </p>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="flex-grow bg-transparent border-b border-[var(--line-on-ink)] px-0 py-3 text-paper placeholder-[rgba(245,242,234,0.45)] focus:outline-none focus:border-[var(--gold)] text-base"
          disabled={isSubmitting}
          required
        />
        <button type="submit" className="sh-btn sh-btn--gold justify-center" disabled={isSubmitting}>
          {isSubmitting ? 'Subscribing…' : 'Subscribe'}
        </button>
      </form>
      {error && (
        <p className="mt-3 text-red-300 text-sm" role="alert">{error}</p>
      )}
    </div>
  );
};

export default HomeNewsletterSignup;
