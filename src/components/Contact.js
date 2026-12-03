"use client";

import { useState } from "react";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  }

  return (
    <section id="contact" className="py-24 border-b border-sky-blue/10">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-4xl mb-12 text-center"
          data-aos="zoom-in-up"
          >
            Get In <span className="text-sky-blue">Touch</span>
          </h2>
          <p className="text-text-muted mb-8">
            Feel free to reach out for layout collaborations, freelance
            adjustments, or professional inquiries.
          </p>

          <form
            className="flex flex-col gap-4 text-left"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
                value={form.name}
                onChange={handleChange}
                disabled={status === "sending"}
                className="bg-bg-card border border-white/10 p-3 rounded text-text-main focus:outline-none focus:border-sky-blue disabled:opacity-60"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                value={form.email}
                onChange={handleChange}
                disabled={status === "sending"}
                className="bg-bg-card border border-white/10 p-3 rounded text-text-main focus:outline-none focus:border-sky-blue disabled:opacity-60"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Your structural message container..."
                required
                value={form.message}
                onChange={handleChange}
                disabled={status === "sending"}
                className="bg-bg-card border border-white/10 p-3 rounded text-text-main focus:outline-none focus:border-sky-blue disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-4 self-start py-3 px-8 rounded font-semibold bg-primary-blue text-text-main border border-primary-blue transition-all duration-300 hover:bg-transparent hover:border-sky-blue hover:text-sky-blue hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
              data-aos="zoom-in"
              ata-aos-offset="300"
              data-aos-easing="ease-in-sine"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-sky-blue text-sm mt-2">
                Thanks! Your message has been sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-sm mt-2">
                {errorMsg || "Something went wrong. Please try again."}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
