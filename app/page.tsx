import Link from "next/link";
import { HeroPrompt } from "@/components/hero-prompt";
import { KnownIssues } from "@/components/known-issues";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Squiggle } from "@/components/squiggle";
import { Ticker } from "@/components/ticker";
import { Button, Chips, Section } from "@/components/ui";

export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="main">
        <div className="ed-container">
          <div className="ed-hero">
            <div className="ed-hero-copy">
              <h1 className="ed-display-xl">
                I make vibe-coded apps safe to put in front of paying customers.
              </h1>
              <p className="ed-lede">
                You built it fast with AI, and people want it. Now it looks like{" "}
                <Squiggle
                  variant="warn"
                  code="AiSlopDetected"
                  message={
                    <>
                      Expected: <span className="tt-type">brand</span>, received:{" "}
                      <span className="tt-type">genericUI</span>
                    </>
                  }
                >
                  AI slop
                </Squiggle>{" "}
                and the{" "}
                <Squiggle
                  variant="error"
                  code="RlsMissing"
                  message={
                    <>
                      public tables without{" "}
                      <span className="tt-type">rowLevelSecurity</span>
                    </>
                  }
                >
                  data isn&apos;t locked down
                </Squiggle>
                . I clean up the UI, harden auth and storage, and rebuild the
                parts that can&apos;t be saved.
              </p>
              <div className="ed-hero-actions">
                <Button href="#contact">
                  Start a rescue
                </Button>
                <Button href="#work" variant="secondary">
                  See shipped work
                </Button>
              </div>
            </div>

            <HeroPrompt />
          </div>
        </div>

        <Ticker />

        <Section id="services" label="What I fix">
          <div className="ed-services">
            <article className="ed-service">
              <h3 className="ed-h2">
                De-slop the{" "}
                <Squiggle
                  variant="warn"
                  code="GenericUI"
                  message={
                    <>
                      Type <span className="tt-type">AiTemplate</span> is not
                      assignable to <span className="tt-type">Brand</span>
                    </>
                  }
                >
                  UI
                </Squiggle>
              </h3>
              <p className="ed-service-d">
                Typography, layout and branding chosen for your product, so it stops looking like every other AI app.
              </p>
            </article>
            <article className="ed-service">
              <h3 className="ed-h2">
                Lock down your{" "}
                <Squiggle
                  variant="error"
                  code="DataExposed"
                  message={
                    <>
                      Expected: <span className="tt-type">authorizedAccess</span>,
                      received: <span className="tt-type">publicSelect</span>
                    </>
                  }
                >
                  data
                </Squiggle>
              </h3>
              <p className="ed-service-d">
                Auth, row-level security, secrets and API routes, checked against who should actually see what.
              </p>
            </article>
            <article className="ed-service">
              <h3 className="ed-h2">
                Stabilize what you{" "}
                <Squiggle
                  variant="warn"
                  code="VibeUnstable"
                  message={
                    <>
                      Next prompt may overwrite{" "}
                      <span className="tt-type">workingCode</span>
                    </>
                  }
                >
                  vibe-coded
                </Squiggle>
              </h3>
              <p className="ed-service-d">
                Tests around the risky parts and clear boundaries in the code, so the next AI-assisted change doesn&apos;t break production.
              </p>
            </article>
            <article className="ed-service">
              <h3 className="ed-h2">
                Rebuild what{" "}
                <Squiggle
                  variant="error"
                  code="Unmaintainable"
                  message={
                    <>
                      Architecture not found:{" "}
                      <span className="tt-type">cannotBeSaved</span>
                    </>
                  }
                >
                  can&apos;t be saved
                </Squiggle>
              </h3>
              <p className="ed-service-d">
                Keep the product and replace the unmaintainable parts in phases, without freezing your roadmap for six months.
              </p>
            </article>
          </div>
        </Section>

        <Section id="work" label="Shipped work">
          <div>
            <div className="ed-intro">
              <p className="ed-h3">The Rosetta Suite</p>
              <p className="ed-body">
                Three AI tools under one name, each taken from idea to a live
                product.
              </p>
              <Chips items={["SvelteKit", "Supabase", "OpenAI API", "Stripe", "PostHog", "Vercel"]} />
            </div>
            <div className="ed-cards">
              <a href="https://chartrosetta.com" target="_blank" rel="noopener noreferrer" className="ed-card">
                <div className="ed-card-head">
                  <h3 className="ed-h2">Chart Rosetta</h3>
                  <span className="ed-card-url">
                    chartrosetta.com
                  </span>
                </div>
                <div className="ed-card-desc">
                  Takes any{" "}
                  chart screenshot{" "}
                  and returns a plain-English summary:
                  <ul className="ed-dash">
                    <li>what it shows</li>
                    <li>the key insight</li>
                    <li>what to do next</li>
                  </ul>
                </div>
              </a>
              <a href="https://reportrosetta.com" target="_blank" rel="noopener noreferrer" className="ed-card">
                <div className="ed-card-head">
                  <h3 className="ed-h2">Report Rosetta</h3>
                  <span className="ed-card-url">
                    reportrosetta.com
                  </span>
                </div>
                <div className="ed-card-desc">
                  Converts any{" "}
                  business report{" "}
                  (PDF, CSV, URL, or pasted text) into four plain-English outputs:
                  <ul className="ed-dash">
                    <li>summary</li>
                    <li>key findings</li>
                    <li>actions</li>
                    <li>what to ignore</li>
                  </ul>
                </div>
              </a>
              <a href="https://leadrosetta.ednsy.com" target="_blank" rel="noopener noreferrer" className="ed-card">
                <div className="ed-card-head">
                  <h3 className="ed-h2">Lead Rosetta</h3>
                  <span className="ed-card-url">
                    leadrosetta.ednsy.com
                  </span>
                </div>
                <div className="ed-card-desc">
                  Auto-generates{" "}
                  personalized demo websites{" "}
                  for prospects using their Google Business Profile, so agencies
                  send a built demo instead of a generic pitch.
                </div>
              </a>
            </div>

            <div className="ed-gap-8" />

            <div className="ed-intro">
              <p className="ed-h3">Android</p>
              <p className="ed-body">
                A native app for people who have fifteen seconds, not a desk.
              </p>
            </div>
            <div className="ed-cards">
              <Link href="/work/nah-meter" className="ed-card ed-card-feature">
                <div className="ed-card-head">
                  <h3 className="ed-h2">nah.meter</h3>
                  <span className="ed-card-url">
                    read the case study
                  </span>
                </div>
                <div className="ed-card-desc">
                  Reads every{" "}
                  delivery offer{" "}
                  off the screen with on-device OCR, does the $/hr maths against the
                  courier&apos;s own rules, and answers in one word before the timer runs out.
                  Never taps, never goes online.
                </div>
              </Link>
            </div>

            <div className="ed-gap-8" />

            <div className="ed-intro">
              <p className="ed-h3">Client builds</p>
              <p className="ed-body">
                Sites I designed, built and shipped for local businesses.
              </p>
            </div>
            <div className="ed-cards">
              <Link href="/work/6ixback" className="ed-card ed-card-feature">
                <div className="ed-card-head">
                  <h3 className="ed-h2">6ixBack</h3>
                  <span className="ed-card-url">
                    read the case study
                  </span>
                </div>
                <div className="ed-card-desc">
                  Toronto and the GTA&apos;s home for{" "}
                  pickup volleyball
                  : browse drop-ins, join leagues, and host games with direct
                  e-Transfer to captains. No platform fees, and no payment
                  processor anywhere in the system.
                </div>
              </Link>
              <a href="https://clearwego.ca" target="_blank" rel="noopener noreferrer" className="ed-card">
                <div className="ed-card-head">
                  <h3 className="ed-h2">Clear We Go</h3>
                  <span className="ed-card-url">
                    clearwego.ca
                  </span>
                </div>
                <div className="ed-card-desc">
                  Property, estate, and house{" "}
                  cleanout service{" "}
                  for Toronto and the GTA. Quote flow, documented clearing, and a
                  path from assessment to swept handoff.
                </div>
              </a>
            </div>
            <a href="#contact" className="ed-more">
              More is in progress. Get in touch if you want an early look.
            </a>
          </div>
        </Section>

        <Section id="known-issues" label="Problems I get hired for">
          <KnownIssues />
        </Section>

        <section className="ed-section ed-cta" aria-labelledby="cta-heading">
          <div className="ed-container">
            <h2 className="ed-display-l" id="cta-heading">
              Don&apos;t ship the demo as the product.
            </h2>
            <p className="ed-lede">
              I&apos;m taking on rescue projects now. Tell me what&apos;s broken and
              I&apos;ll tell you what I&apos;d fix first.
            </p>
            <div className="ed-cta-actions">
              <Button href="#contact">Get it production-ready</Button>
              <Button href="/work/6ixback" variant="secondary">
                Read the 6ixBack case study
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
