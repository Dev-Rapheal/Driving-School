"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    programme: "",
    message: "",
  });

  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.fullName.trim() || !form.phone.trim() || !form.programme) {
      setError("Please complete all required fields.");
      return;
    }

    const whatsappMessage = `
Hello PAL-DUNAMIS Driving School,

I would like to make an enquiry.

Full Name: ${form.fullName}
Phone Number: ${form.phone}
Area of Interest: ${form.programme}

Additional Message:
${form.message || "No additional message."}
    `.trim();

    const whatsappUrl = `https://wa.me/${
      SITE_CONFIG.contact.whatsapp
    }?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  }

  const inputClass =
    "mt-2 w-full rounded-md border border-black/15 bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition placeholder:text-gray-400 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10";

  return (
    <form onSubmit={handleSubmit} className='space-y-6'>
      <div>
        <label
          htmlFor='fullName'
          className='text-sm font-semibold text-brand-charcoal'
        >
          Full Name *
        </label>

        <input
          id='fullName'
          type='text'
          autoComplete='name'
          required
          value={form.fullName}
          onChange={event => updateField("fullName", event.target.value)}
          placeholder='Enter your full name'
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor='phone'
          className='text-sm font-semibold text-brand-charcoal'
        >
          Phone Number *
        </label>

        <input
          id='phone'
          type='tel'
          autoComplete='tel'
          required
          value={form.phone}
          onChange={event => updateField("phone", event.target.value)}
          placeholder='Enter your phone number'
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor='programme'
          className='text-sm font-semibold text-brand-charcoal'
        >
          What are you interested in? *
        </label>

        <select
          id='programme'
          required
          value={form.programme}
          onChange={event => updateField("programme", event.target.value)}
          className={inputClass}
        >
          <option value=''>Select an option</option>
          <option value='Beginner Driving Lessons'>
            Beginner Driving Lessons
          </option>
          <option value='Practical Driving Training'>
            Practical Driving Training
          </option>
          <option value='Refresher Driving Lessons'>
            Refresher Driving Lessons
          </option>
          <option value='Road Signs and Safety Education'>
            Road Signs and Safety Education
          </option>
          <option value='General Enquiry'>General Enquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor='message'
          className='text-sm font-semibold text-brand-charcoal'
        >
          Additional Message
        </label>

        <textarea
          id='message'
          rows={5}
          value={form.message}
          onChange={event => updateField("message", event.target.value)}
          placeholder='Tell us a little more about your enquiry...'
          className={inputClass}
        />
      </div>

      {error && (
        <p role='alert' className='text-sm font-medium text-red-600'>
          {error}
        </p>
      )}

      <button
        type='submit'
        className='flex w-full items-center justify-center gap-3 rounded-md bg-brand-red px-6 py-4 font-semibold text-white transition hover:bg-brand-red-dark'
      >
        <MessageCircle size={19} />
        Continue to WhatsApp
      </button>

      <p className='text-center text-xs leading-6 text-brand-gray'>
        Your details are placed into a WhatsApp message. You will need to press
        Send in WhatsApp to submit your enquiry.
      </p>
    </form>
  );
}
