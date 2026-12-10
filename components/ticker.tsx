const TOOLS = [
  ".NET 8 / C#",
  "ASP.NET Web API",
  "Blazor / WASM",
  "SvelteKit",
  "React / TypeScript",
  "EF Core / Dapper",
  "SQL Server",
  "PostgreSQL",
  "Supabase",
  "Snowflake",
  "AWS EC2 / Lambda",
  "Docker",
  "GitHub Actions",
  "SAML 2.0 / OAuth 2.0",
  "JWT / SSO / RBAC",
  "OpenAI API",
  "Retell AI",
  "ElevenLabs",
  "n8n / Make.com",
  "Stripe",
  "PostHog",
  "Vercel",
  "Zapier",
  "Twilio",
  "SendGrid",
  "Google Workspace",
  "Slack API",
  "Airtable",
  "Notion API",
  "Typeform",
  "Mailchimp",
  "PayPal",
  "Google Analytics",
  "Google Maps API",
  "Calendly",
  "WhatsApp Business API",
] as const;

export function Ticker() {
  return (
    <div className="ed-ticker">
      <div className="ed-container">
        <p className="ed-ticker-label">Tools I work with</p>
        <ul className="ed-ticker-track">
          {TOOLS.map((t) => (
            <li key={t} className="ed-ticker-item">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
