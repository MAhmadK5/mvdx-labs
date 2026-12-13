"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Full-Stack MERN & Next.js",
    budget: "$1,000 – $3,000",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        service: "Full-Stack MERN & Next.js",
        budget: "$1,000 – $3,000",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-white/10 bg-white/[0.02] p-8 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="Alex Rivera"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-white/10 bg-black px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-[#FF4D00]"
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
            Email or WhatsApp *
          </label>
          <input
            type="text"
            required
            placeholder="alex@company.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border border-white/10 bg-black px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-[#FF4D00]"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
            Discipline
          </label>
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full border border-white/10 bg-black px-4 py-3.5 text-sm text-white transition outline-none focus:border-[#FF4D00]"
          >
            <option value="Full-Stack MERN & Next.js">
              Full-Stack MERN &amp; Next.js
            </option>
            <option value="AI & LLM Systems">AI &amp; LLM Systems</option>
            <option value="Data Science & Analytics">
              Data Science &amp; Analytics
            </option>
            <option value="Cross-Platform Mobile App">
              Cross-Platform Mobile App
            </option>
            <option value="Technical SEO & Speed">
              Technical SEO &amp; Speed
            </option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
            Target Scope
          </label>
          <select
            value={formData.budget}
            onChange={(e) =>
              setFormData({ ...formData, budget: e.target.value })
            }
            className="w-full border border-white/10 bg-black px-4 py-3.5 text-sm text-white transition outline-none focus:border-[#FF4D00]"
          >
            <option value="MVP Sprint ($500 – $1,500)">
              MVP Sprint ($500 – $1,500)
            </option>
            <option value="$1,500 – $3,500">$1,500 – $3,500</option>
            <option value="$3,500+ Enterprise">$3,500+ Full Platform</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
          Project Brief *
        </label>
        <textarea
          rows={4}
          required
          placeholder="What problem are we solving, and what is your target launch window?"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full border border-white/10 bg-black px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition outline-none focus:border-[#FF4D00]"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          DIRECT RESPONSE // &lt; 24H
        </span>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-[#FF4D00] px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black disabled:opacity-50 sm:w-auto"
        >
          {status === "loading" ? "Dispatching..." : "Initiate Build →"}
        </button>
      </div>

      {status === "success" && (
        <div className="border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-400">
          ✓ Brief received. Principal engineer will respond within 24 hours.
        </div>
      )}

      {status === "error" && (
        <div className="border border-red-500/30 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-400">
          Something went wrong. Email connectahmadkhalid@gmail.com directly.
        </div>
      )}
    </form>
  );
}