import type { PlaceArtworkKind } from "@/lib/places";

export default function PlaceArtwork({
  kind,
  className = "",
}: {
  kind: PlaceArtworkKind;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 680 280"
    >
      {kind === "colorful" ? (
        <>
          <rect width="680" height="280" fill="#b9dcea" />
          <path d="M0 174 135 87l126 87 149-111 157 111v106H0Z" fill="#739a72" />
          <path d="m0 204 160-66 126 70 137-69 257 80v61H0Z" fill="#547a67" />
          <path d="M0 239c126-24 225 10 340-2s220-35 340-11v54H0Z" fill="#7fc4ca" />
          <path d="m36 166 37-29 39 29v44H36Z" fill="#f4c95d" />
          <path d="m30 168 43-38 44 38Z" fill="#d75b55" />
          <path d="m128 139 42-34 43 34v60h-85Z" fill="#f7eee0" />
          <path d="m122 141 48-42 48 42Z" fill="#2e8490" />
          <path d="m228 174 38-31 40 31v45h-78Z" fill="#f3a45e" />
          <path d="m222 176 44-39 45 39Z" fill="#805a9b" />
          <path d="m368 153 42-35 41 35v59h-83Z" fill="#f4d36d" />
          <path d="m362 155 48-43 47 43Z" fill="#d95a54" />
          <path d="m476 182 38-29 39 29v47h-77Z" fill="#e6eee0" />
          <path d="m470 184 44-37 45 37Z" fill="#36919b" />
          <path d="M0 260c128-22 226 12 343-3s221-30 337-12" fill="none" stroke="#d8f0eb" strokeWidth="5" />
        </>
      ) : null}
      {kind === "park" ? (
        <>
          <rect width="680" height="280" fill="#bfe2f0" />
          <circle cx="552" cy="54" r="28" fill="#f5da8e" />
          <path d="M0 200c116-25 218-9 330-22s230-4 350 18v84H0Z" fill="#88ad7b" />
          <path d="M162 203v-73h38v73M469 204v-92h35v92" fill="#795e46" />
          <path d="M157 134c-29-45-9-60 25-29 8-48 39-48 40 0 29-25 51-7 21 29ZM461 119c-26-37-8-50 21-24 7-40 34-39 35 0 25-20 43-5 18 24Z" fill="#3f8264" />
          <path d="M234 205v-69h212v69Z" fill="#f4efe3" />
          <path d="M218 138h244l-19-21H238Z" fill="#d38e61" />
          <path d="M311 137v-31c0-29 56-29 56 0v31Z" fill="#f5f0e4" />
          <path d="M304 106c1-36 69-36 70 0Z" fill="#ddc59d" />
          <path d="M328 106V89c0-15 22-15 22 0v17Z" fill="#f6f0e4" />
          <path d="M269 159h24v46h-24ZM389 159h24v46h-24Z" fill="#78a7aa" />
          <path d="M330 163h21v42h-21Z" fill="#8a684d" />
          <path d="M0 236c122-21 234 3 337-7s220-15 343 2" fill="none" stroke="#dbe8c8" strokeWidth="8" />
        </>
      ) : null}
      {kind === "heritage" ? (
        <>
          <rect width="680" height="280" fill="#c5e2ee" />
          <path d="M0 210c136-22 239-4 346-15s222-4 334 14v71H0Z" fill="#94a987" />
          <path d="M91 220V116h203v104Z" fill="#f2e7d2" />
          <path d="M76 119h232l-20-34H96Z" fill="#a95c42" />
          <path d="M322 220V94h247v126Z" fill="#e7d2ae" />
          <path d="M306 98h280l-22-38H328Z" fill="#714d42" />
          <path d="M115 139h30v35h-30ZM167 139h30v35h-30ZM219 139h30v35h-30ZM115 185h30v35h-30ZM167 185h30v35h-30ZM219 185h30v35h-30Z" fill="#75969a" />
          <path d="M349 120h34v43h-34ZM407 120h34v43h-34ZM465 120h34v43h-34ZM349 176h34v44h-34ZM407 176h34v44h-34ZM465 176h34v44h-34Z" fill="#718c8e" />
          <path d="M0 245c144-25 240 9 359-4s209-23 321-7" fill="none" stroke="#e2e8d2" strokeWidth="8" />
        </>
      ) : null}
    </svg>
  );
}
