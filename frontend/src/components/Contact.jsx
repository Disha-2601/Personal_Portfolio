import { useState } from "react";
import axios from "axios";
import { toast, Toaster } from "sonner";
import { Send, Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in name, email and message");
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent — I'll get back to you soon!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const detail = err?.response?.data?.detail || "Failed to send. Try again.";
      toast.error(typeof detail === "string" ? detail : "Failed to send");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative px-6 sm:px-10 py-32 overflow-hidden"
    >
      <Toaster theme="dark" position="bottom-right" />
      <div className="glow" style={{ width: 480, height: 480, background: "rgba(255, 143, 184,0.12)", top: "-100px", left: "-120px" }} />
      <div className="glow" style={{ width: 500, height: 500, background: "rgba(255, 143, 184,0.15)", bottom: -200, right: -100 }} />

      <div className="relative max-w-[1320px] mx-auto z-10">
        <div className="section-tag mb-8">
          <span className="eyebrow">Contact</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95]" data-testid="contact-headline">
              Let&apos;s Build <br />
              Something <br />
              <span className="text-[color:var(--accent)]">Intelligent</span>
            </h2>
            <p className="mt-8 max-w-md text-[color:var(--ink-dim)] text-base sm:text-lg leading-relaxed">
              Open to internships, collaborations, and AI-powered product ideas that need
              thoughtful engineering.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                data-testid="contact-email-link"
                className="flex items-center justify-between p-5 card-soft group"
              >
                <div className="flex items-center gap-4">
                  <Mail className="text-[color:var(--accent)]" size={18} />
                  <span>{PROFILE.email}</span>
                </div>
                <ArrowUpRight className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" size={18} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-github-link"
                className="flex items-center justify-between p-5 card-soft group"
              >
                <div className="flex items-center gap-4">
                  <Github className="text-[color:var(--accent)]" size={18} />
                  <span>github.com/Disha-2601</span>
                </div>
                <ArrowUpRight className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" size={18} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-linkedin-link"
                className="flex items-center justify-between p-5 card-soft group"
              >
                <div className="flex items-center gap-4">
                  <Linkedin className="text-[color:var(--accent)]" size={18} />
                  <span>linkedin.com/in/disha-gupta26</span>
                </div>
                <ArrowUpRight className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" size={18} />
              </a>
            </div>
          </div>

          <form
            onSubmit={submit}
            data-testid="contact-form"
            className="lg:col-span-6 card-soft p-8 sm:p-10"
          >
            <h3 className="font-display text-2xl uppercase mb-6">Drop a message</h3>
            <div className="space-y-2">
              <label className="block">
                <span className="eyebrow text-[10px]">Name</span>
                <input
                  data-testid="contact-input-name"
                  className="input-line"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </label>
              <label className="block">
                <span className="eyebrow text-[10px]">Email</span>
                <input
                  data-testid="contact-input-email"
                  type="email"
                  className="input-line"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </label>
              <label className="block">
                <span className="eyebrow text-[10px]">Subject</span>
                <input
                  data-testid="contact-input-subject"
                  className="input-line"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="eyebrow text-[10px]">Message</span>
                <textarea
                  data-testid="contact-input-message"
                  className="input-line resize-none"
                  placeholder="Tell me about the opportunity, idea or project..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={sending}
              data-testid="contact-submit-btn"
              className="btn-solid mt-8 w-full justify-center disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send message"} <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
