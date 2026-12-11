"use client";

import { useState, ChangeEvent, FormEvent } from "react";

interface LeadFormData {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

interface FormStatus {
  loading: boolean;
  success: string | null;
  error: string | null;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    email: "",
    service: "Full-Stack Web App",
    budget: "$1,000 - $3,000",
    message: "",
  });

  const [status, setStatus] = useState<FormStatus>({
    loading: false,
    success: null,
    error: null,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
   const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result: { success: boolean; error?: string } = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to send inquiry");
      }

      setStatus({
        loading: false,
        success: "Brief received. We will respond within 24 hours.",
        error: null,
      });
      setFormData({
        name: "",
        email: "",
        service: "Full-Stack Web App",
        budget: "$1,000 - $3,000",
        message: "",
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      setStatus({ loading: false, success: null, error: errorMessage });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-neutral-900 bg-white p-8 transition-colors dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
            01 / Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Alex Rivera"
            className="w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-950 placeholder-neutral-400 transition focus:border-[#FF4D00] focus:outline-none dark:border-neutral-800 dark:text-white dark:placeholder-neutral-600"
          />
        </div>
        <div>
          <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
            02 / Email
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="alex@company.com"
            className="w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-950 placeholder-neutral-400 transition focus:border-[#FF4D00] focus:outline-none dark:border-neutral-800 dark:text-white dark:placeholder-neutral-600"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
            03 / Scope
          </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full border-b border-neutral-300 bg-white py-2.5 text-sm text-neutral-950 transition focus:border-[#FF4D00] focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
          >
            <option>Full-Stack Web App</option>
            <option>Custom Shopify Storefront</option>
            <option>AI / SaaS MVP Build</option>
            <option>UI/UX Redesign</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
            04 / Budget
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full border-b border-neutral-300 bg-white py-2.5 text-sm text-neutral-950 transition focus:border-[#FF4D00] focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
          >
            <option>Under $1,000</option>
            <option>$1,000 - $3,000</option>
            <option>$3,000 - $7,500</option>
            <option>$7,500+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
          05 / Project Brief
        </label>
        <textarea
          name="message"
          rows={3}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Outline your timeline, core features, and goals..."
          className="w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-950 placeholder-neutral-400 transition focus:border-[#FF4D00] focus:outline-none dark:border-neutral-800 dark:text-white dark:placeholder-neutral-600"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status.loading}
          className="w-full bg-neutral-950 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#FF4D00] disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-[#FF4D00] dark:hover:text-white"
        >
          {status.loading ? "Sending Brief..." : "Submit Inquiry →"}
        </button>
      </div>

      {status.success && (
        <p className="border-l-2 border-[#FF4D00] pl-3 text-xs font-medium text-neutral-900 dark:text-neutral-200">
          {status.success}
        </p>
      )}
      {status.error && (
        <p className="border-l-2 border-red-600 pl-3 text-xs font-medium text-red-600">
          Error: {status.error}
        </p>
      )}
    </form>
  );
}