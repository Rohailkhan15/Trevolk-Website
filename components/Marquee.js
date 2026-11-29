import { Mail, MessageCircle, CalendarCheck, BarChart3, Database, Bot, MonitorSmartphone, Workflow } from "lucide-react";

/*
 * Slow ribbon of the jobs we take over, between the stats and services.
 * Each track is rendered twice so the loop is seamless; the copy is hidden
 * from screen readers. Hover pauses it, reduced motion shows it still.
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

/* Cream band, two rows running opposite ways: solid navy words with Amber icons over outlined words */
function RowsMarquee() {
  return (
    <section aria-label="What we automate" className="mq-rows bg-grain relative overflow-hidden border-b border-[#F3E4C2] bg-cream py-8 sm:py-10">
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
        className="mt-2 sm:mt-3"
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

export default function Marquee() {
  return <RowsMarquee />;
}
