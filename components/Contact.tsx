import { site } from "@/lib/site";

/** Direct ways to reach us. Anything left empty in lib/site.ts is hidden. */
export function Contact() {
  const links = [
    site.email && { label: "Email", text: site.email, href: `mailto:${site.email}` },
    site.x && { label: "X", text: `@${site.x}`, href: `https://x.com/${site.x}` },
    site.instagram && { label: "Instagram", text: `@${site.instagram}`, href: `https://www.instagram.com/${site.instagram}/` },
  ].filter((l) => !!l);

  return (
    <ul className="contact">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
            <span>{l.label}</span>{l.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
