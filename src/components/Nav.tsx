import Link from "next/link";

const links = [
  ["/#experience", "Experience"],
  ["/#projects", "Projects"],
  ["/#skills", "Skills"],
  ["/#photos", "Off the clock"],
  ["/#contact", "Contact"],
] as const;

export function Nav() {
  return (
    <nav className="pill" aria-label="Main">
      {links.map(([href, label]) => (
        <Link key={href} href={href}>{label}</Link>
      ))}
    </nav>
  );
}
