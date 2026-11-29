"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  className?: string;
};

// front-end only for now: wire `onSubmit` to your mailing provider later
export default function NewsletterForm({ className }: NewsletterFormProps) {
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setDone(true);
  };

  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex h-12 border border-white/40 transition-colors focus-within:border-nitro">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          onChange={() => setDone(false)}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40 md:text-base"
        />
        <button
          type="submit"
          className="bg-nitro px-5 text-sm font-semibold text-ink transition-colors hover:bg-white md:px-8 md:text-base"
        >
          Join
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-5 text-xs text-nitro">
        {done ? "You're on the list. Stay charged." : ""}
      </p>
    </form>
  );
}
