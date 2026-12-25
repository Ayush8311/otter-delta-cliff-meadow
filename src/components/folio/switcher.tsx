import { Link } from "@tanstack/react-router";

const sites = [
  { to: "/", label: "Chhaya" },
  { to: "/cafe", label: "Nilgiri" },
  { to: "/stationery", label: "Rang" },
] as const;

export function SampleBar({ current }: { current: (typeof sites)[number]["label"] }) {
  return (
    <nav className="sample-bar" aria-label="Sample websites">
      <span className="sample-kicker">Samples</span>
      {sites.map((site) => (
        <Link
          key={site.to}
          to={site.to}
          aria-current={site.label === current ? "page" : undefined}
          className="sample-link"
        >
          {site.label}
        </Link>
      ))}
    </nav>
  );
}
