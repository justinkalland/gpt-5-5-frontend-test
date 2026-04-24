"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const inputClass =
  "w-full rounded-none border-0 border-b border-ink/20 bg-transparent px-0 py-4 text-base text-ink outline-none transition placeholder:text-stone focus:border-gilt";

export function InquiryForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const body = [
      `Destination interest: ${data.get("destination")}`,
      `Travel dates: ${data.get("dates")}`,
      `Number of guests: ${data.get("guests")}`,
      `Email: ${data.get("email")}`,
      "",
      `Notes: ${data.get("notes")}`,
    ].join("\n");

    const subject = encodeURIComponent("Private Journey Inquiry");
    window.location.href = `mailto:concierge@aureliaprivatejourneys.com?subject=${subject}&body=${encodeURIComponent(
      body,
    )}`;
    setPrepared(true);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-ink/56">
            Destination Interest
          </span>
          <select
            name="destination"
            className={inputClass}
            defaultValue="Amalfi Coast"
            aria-label="Destination interest"
          >
            <option>Amalfi Coast</option>
            <option>Kyoto</option>
            <option>Marrakech</option>
            <option>Patagonia</option>
            <option>St. Moritz</option>
            <option>Zanzibar</option>
            <option>Open to guidance</option>
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-ink/56">
            Travel Dates
          </span>
          <input
            name="dates"
            className={inputClass}
            placeholder="October 2026 / flexible"
            required
          />
        </label>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-ink/56">
            Number of Guests
          </span>
          <input
            name="guests"
            type="number"
            min="1"
            className={inputClass}
            placeholder="2"
            required
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-ink/56">
            Email
          </span>
          <input
            name="email"
            type="email"
            className={inputClass}
            placeholder="name@example.com"
            required
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-ink/56">
          Notes
        </span>
        <textarea
          name="notes"
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Tell us about pace, privacy, celebrations, residences, or rare access you would like considered."
        />
      </label>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ivory transition hover:bg-gilt focus:outline-none focus:ring-2 focus:ring-gilt focus:ring-offset-4 focus:ring-offset-bone"
        >
          Request a Private Consultation
          <ArrowUpRight
            size={17}
            className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
        <p className="text-sm leading-6 text-ink-soft/58" aria-live="polite">
          {prepared
            ? "Your email draft has been prepared for the private office."
            : "Handled discreetly by the Aurelia private office."}
        </p>
      </div>
    </form>
  );
}
