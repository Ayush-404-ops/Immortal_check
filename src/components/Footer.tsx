import { ArrowUp } from "lucide-react";
import { siteConfig } from "../data/site";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono text-xs text-paper-dim">
        <p>
          © {CURRENT_YEAR} {siteConfig.name} · built with React, Tailwind and too much cocoa
        </p>
        <a href="#top" className="nb-btn nb-btn--ghost w-fit">
          <ArrowUp size={13} aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
