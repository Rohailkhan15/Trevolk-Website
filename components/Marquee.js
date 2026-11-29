import { Mail, MessageCircle, CalendarCheck, BarChart3, Database, Bot, MonitorSmartphone, Workflow } from "lucide-react";

/*
 * Slow ribbon of the jobs we take over, between the stats and services.
 * Cream band so it reads apart from the white services section below.
 * Words come from the hero line and the service list (eight items, so the solid and outlined styles alternate across the loop). The track is
 * rendered twice so the loop is seamless; the copy is hidden from
 * screen readers. Hover pauses it, reduced motion shows it still.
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

function Track({ hidden }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {marqueeItems.map(({ icon: Icon, label }) => (
        <li key={label} className="marquee-item">
          <span className="icon-tile">
            <Icon size={22} strokeWidth={2} aria-hidden="true" />
          </span>
          {label}
          <span className="marquee-sep ml-8" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <section aria-label="What we automate" className="bg-grain relative border-b border-[#F3E4C2] bg-cream py-8 sm:py-10">
      <div className="marquee">
        <Track />
        <Track hidden />
      </div>
    </section>
  );
}
