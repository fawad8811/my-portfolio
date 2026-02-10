"use client";

import type { FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      alert("Thanks for reaching out — I’ll review and reply soon.");
      form.reset();
    } catch {
      alert("Something went wrong. Please try again or email directly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-5 text-sm dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300"
        >
          Name
        </label>
        <Input id="name" name="name" required />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300"
        >
          Email
        </label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <label
          htmlFor="company"
          className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300"
        >
          Company (optional)
        </label>
        <Input id="company" name="company" />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-300"
        >
          What would you like to work on?
        </label>
        <Textarea id="message" name="message" rows={5} required />
      </div>
      <Button type="submit" className="w-full rounded-full">
        Send message
      </Button>
    </form>
  );
}

