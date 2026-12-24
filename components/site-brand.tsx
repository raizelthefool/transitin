import Link from "next/link";

export default function SiteBrand() {
  return (
    <Link className="site-brand" href="/" aria-label="Malang Transit, beranda">
      <span className="site-brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="5" y="3.5" width="14" height="15" rx="3" />
          <path d="M8 7h8v6H8zM8 16h.01M16 16h.01M8 18.5l-1 2M16 18.5l1 2" />
          <path d="M8 10h8" />
        </svg>
      </span>
      <span>Malang <strong>Transit</strong></span>
    </Link>
  );
}
