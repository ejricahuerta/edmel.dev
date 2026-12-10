"use client";

import { useCallback, useId, useState } from "react";
import { ContactForm } from "@/components/contact-form";
import { Window } from "@/components/ui";

export function HeroPrompt() {
  const [promptValue, setPromptValue] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [initialMessage, setInitialMessage] = useState("");
  const inputId = useId();

  const onSubmitPrompt = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setInitialMessage(promptValue.trim());
      setIsExpanded(true);
    },
    [promptValue],
  );

  return (
    <Window id="contact" title={isExpanded ? "Rescue request" : "Start a rescue"}>
      {!isExpanded ? (
        <>
          <label htmlFor={inputId} className="ed-ask-label">
            What&apos;s broken in your app?
          </label>
          <form className="ed-ask-bar" onSubmit={onSubmitPrompt}>
            <input
              id={inputId}
              type="text"
              className="ed-ask-input"
              value={promptValue}
              onChange={(e) => setPromptValue(e.target.value)}
              placeholder="e.g. the Supabase tables are public"
              autoComplete="off"
            />
            <button type="submit" className="ed-ask-send" aria-label="Continue to the contact form">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <p className="ed-ask-hint">Press Enter to add your details.</p>
        </>
      ) : (
        <ContactForm initialMessage={initialMessage} />
      )}
    </Window>
  );
}
