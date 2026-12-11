import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sentName, setSentName] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSentName(String(data.get("name") ?? "").trim());
  }

  if (sentName !== null) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border bg-card p-6 glow-cyan sm:p-8" aria-live="polite">
        <span className="grid size-12 place-items-center rounded-full bg-neon text-neon-foreground">
          <Check className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold uppercase">Message sent</h3>
        <p className="mt-2 text-muted-foreground">Thanks, {sentName}. We'll get back to you soon.</p>
        <Button variant="neonOutline" className="mt-6 h-11" onClick={() => setSentName(null)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
      <div className="grid gap-2">
        <Label htmlFor="contact-name">Name</Label>
        <Input id="contact-name" name="name" required maxLength={80} placeholder="Player One" className="h-11" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-email">Email</Label>
        <Input id="contact-email" name="email" type="email" required maxLength={120} placeholder="you@example.com" className="h-11" />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" name="message" required maxLength={1000} rows={5} placeholder="Ask about group bookings, tournaments or anything else." />
      </div>
      <Button type="submit" variant="neon" className="h-12 sm:col-span-2">
        Send message
      </Button>
    </form>
  );
}
