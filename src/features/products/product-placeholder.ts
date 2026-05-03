function escapeSvgText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function createProductPlaceholderImage(label: string) {
  const safeLabel = escapeSvgText(label.trim().slice(0, 28) || "Fresh grocery");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EEF4EC" />
          <stop offset="100%" stop-color="#DDEADB" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#bg)" />
      <circle cx="644" cy="164" r="114" fill="#F4B942" opacity="0.22" />
      <circle cx="182" cy="654" r="146" fill="#2F7D46" opacity="0.14" />
      <rect x="158" y="192" width="484" height="420" rx="48" fill="#FFFFFF" />
      <path d="M292 332h216c27.614 0 50 22.386 50 50v128c0 27.614-22.386 50-50 50H292c-27.614 0-50-22.386-50-50V382c0-27.614 22.386-50 50-50Z" fill="#2F7D46" opacity="0.1" />
      <path d="M306 332c10-54 44-82 94-82s84 28 94 82" fill="none" stroke="#2F7D46" stroke-width="24" stroke-linecap="round" />
      <circle cx="348" cy="438" r="26" fill="#2F7D46" />
      <circle cx="452" cy="438" r="26" fill="#2F7D46" />
      <path d="M332 506c28 19 68 30 118 30s90-11 118-30" fill="none" stroke="#2F7D46" stroke-width="22" stroke-linecap="round" />
      <text x="400" y="650" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700" fill="#17201A">
        ${safeLabel}
      </text>
      <text x="400" y="696" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#68746B">
        Grocery catalog placeholder
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
