import { navLinks } from "@/lib/constants";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex gap-4 justify-between items-end">
      <div className="flex flex-col gap-3.5 justify-between">
        <div className="flex flex-col">
          <span className="text-xl font-medium">Levy Prado</span>
          <span className="font-serif">Full-Stack Developer</span>
        </div>

        <nav>
          <ul className="flex items-center font-serif gap-6 text-accent">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="hidden xs:block bg-accent shrink-0 rounded-full size-22"></div>
    </header>
  );
}
