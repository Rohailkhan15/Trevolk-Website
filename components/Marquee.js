import { Mail, MessageCircle, CalendarCheck, BarChart3, Database, Bot, MonitorSmartphone, Workflow } from "lucide-react";

/*
 * Slow ribbon of the jobs we take over, between the stats and services.
 * Each track is rendered twice so the loop is seamless; the copy is hidden
 * from screen readers. Hover pauses it, reduced motion shows it still.
 *
 * TEMPORARY: three design options (tapes, rows, chips) are stacked on the
 * home page so Rohail can compare them on the preview. Keep one, delete the rest.
 */
export const marqueeItems = [
  { icon: MessageCircle, label: "Replies" },
  { icon: CalendarCheck, label: "Bookings" },
  { icon: BarChart3, label: "Reports" },
  { icon: Database, label: "Data entry" },
  { icon: Mail, label: "Follow-ups" },
  { icon: Bot, label: "Customer support chatbots" },
  { icon: Workflow, label: "AI automations" },
  { icon: MonitorSmartphone, label: "Web development" },
];

function Loop({ renderItem, reverse = false, className = "" }) {
  const track = (hidden) => (
    <ul className={`marquee-track ${reverse ? "marquee-track--reverse" : ""}`} aria-hidden={hidden || undefined}>
      {marqueeItems.map((item, i) => (
        <li key={item.label} className="flex items-center">
          {renderItem(item, i)}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee ${className}`}>
      {track(false)}
      {track(true)}
    </div>
  );
}

/* Option A: two crossed tapes, a navy one in front and an Amber one behind */
function TapesMarquee() {
  return (
    <section aria-label="What we automate" className="mq-tapes relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mq-tape mq-tape--amber" aria-hidden="true">
        <Loop
          reverse
          renderItem={({ label }) => (
            <span className="mq-tape-small">
              {label}
              <span className="mq-star" aria-hidden="true">✦</span>
            </span>
          )}
        />
      </div>
      <div className="mq-tape mq-tape--navy">
        <Loop
          renderItem={({ icon: Icon, label }, i) => (
            <span className={`mq-tape-big ${i % 2 ? "mq-outline-light" : ""}`}>
              {label}
              <Icon className="mq-inline-icon text-amber" strokeWidth={2.25} aria-hidden="true" />
            </span>
          )}
        />
      </div>
    </section>
  );
}

/* Option B: cream band, two big rows running opposite ways, solid over outlined */
function RowsMarquee() {
  return (
    <section aria-label="What we automate" className="bg-grain relative overflow-hidden border-b border-[#F3E4C2] bg-cream py-12 sm:py-16">
      <div className="mq-rule" aria-hidden="true" />
      <Loop
        renderItem={({ icon: Icon, label }) => (
          <span className="mq-row-word">
            {label}
            <span className="mq-row-icon" aria-hidden="true">
              <Icon strokeWidth={2.25} />
            </span>
          </span>
        )}
      />
      <Loop
        reverse
        className="mt-4 sm:mt-6"
        renderItem={({ label }) => (
          <span className="mq-row-word mq-row-word--outline">
            {label}
            <span className="mq-row-dot" aria-hidden="true" />
          </span>
        )}
      />
      <div className="mq-rule mq-rule--bottom" aria-hidden="true" />
    </section>
  );
}

/* Option C: navy band of chips on the blueprint grid, two rows, chips light up on hover */
function ChipsMarquee() {
  return (
    <section aria-label="What we automate" className="on-navy bg-grain-dark relative overflow-hidden bg-navy py-12 sm:py-16">
      <div className="line-grid pointer-events-none absolute inset-0" style={{ "--grid-color": "rgba(255, 255, 255, 0.05)" }} aria-hidden="true" />
      <div className="relative">
        <Loop
          renderItem={({ icon: Icon, label }) => (
            <span className="mq-chip">
              <span className="mq-chip-icon" aria-hidden="true">
                <Icon strokeWidth={2.25} />
              </span>
              {label}
            </span>
          )}
        />
        <Loop
          reverse
          className="mt-5"
          renderItem={({ icon: Icon, label }) => (
            <span className="mq-chip mq-chip--ghost">
              <span className="mq-chip-icon" aria-hidden="true">
                <Icon strokeWidth={2.25} />
              </span>
              {label}
            </span>
          )}
        />
      </div>
    </section>
  );
}

/* TEMPORARY divider naming each option on the preview */
function OptionLabel({ letter, name }) {
  return (
    <div className="bg-amber-tint px-6 py-3 text-center text-sm font-semibold text-navy">
      Option {letter}: {name}
    </div>
  );
}

export default function Marquee() {
  return (
    <>
      <OptionLabel letter="A" name="Crossed tapes" />
      <TapesMarquee />
      <OptionLabel letter="B" name="Two big rows on cream" />
      <RowsMarquee />
      <OptionLabel letter="C" name="Navy chips" />
      <ChipsMarquee />
    </>
  );
}
