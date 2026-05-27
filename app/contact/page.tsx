"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Button, ButtonLink, Panel } from "@/components/ui";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSubmitted(false);
    }, 3000);
  }

  return (
    <main className="min-h-screen bg-ink bg-radial-violet px-5 py-12 sm:px-8 text-white">
      <div className="mx-auto max-w-2xl">
        <ButtonLink href="/" variant="secondary" className="mb-8">← Back home</ButtonLink>
        
        <h1 className="font-display text-4xl font-black">Get in touch</h1>
        <p className="mt-3 text-muted">Have a question? We'd love to hear from you.</p>

        <Panel className="mt-8">
          {submitted ? (
            <div className="py-12 text-center">
              <Mail className="mx-auto text-mint" size={40} />
              <h2 className="mt-4 font-display text-2xl font-black">Thanks for reaching out!</h2>
              <p className="mt-2 text-muted">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-muted">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="focus-ring mt-2 w-full rounded-md border border-line bg-ink px-4 py-2 text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-muted">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="focus-ring mt-2 w-full rounded-md border border-line bg-ink px-4 py-2 text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-muted">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="focus-ring mt-2 w-full rounded-md border border-line bg-ink px-4 py-2 text-sm"
                  placeholder="Your message..."
                />
              </div>
              <Button type="submit" className="w-full bg-mint text-ink hover:bg-white">
                <Send size={18} /> Send message
              </Button>
            </form>
          )}
        </Panel>

        <Panel className="mt-6">
          <h2 className="font-display text-lg font-black">Other ways to reach us</h2>
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="font-bold">Email:</span>{" "}
              <a href="mailto:hello@tokpulse.com" className="text-mint hover:underline">
                hello@tokpulse.com
              </a>
            </p>
            <p>
              <span className="font-bold">Twitter:</span>{" "}
              <a href="https://twitter.com/tokpulse" target="_blank" rel="noopener noreferrer" className="text-mint hover:underline">
                @tokpulse
              </a>
            </p>
            <p>
              <span className="font-bold">Instagram:</span>{" "}
              <a href="https://instagram.com/tokpulse" target="_blank" rel="noopener noreferrer" className="text-mint hover:underline">
                @tokpulse
              </a>
            </p>
          </div>
        </Panel>
      </div>
    </main>
  );
}
