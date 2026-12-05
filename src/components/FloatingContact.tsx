// Floating WhatsApp + Call buttons, visible on every public page.
export default function FloatingContact({ waHref, telHref }: { waHref: string | null; telHref: string | null }) {
  if (!waHref && !telHref) return null;
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3">
      {telHref && (
        <a href={telHref} aria-label="Call the hotel" className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-ivory ring-2 ring-gold-soft shadow-soft transition-transform hover:scale-105">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
          </svg>
        </a>
      )}
      {waHref && (
        <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft transition-transform hover:scale-105">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.18 1.6 6L4 28l7.14-1.56a12 12 0 0 0 4.9 1.04C22.68 27.48 28 22.08 28 15.44 28 8.8 22.68 3 16.04 3Zm0 21.9a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-4.24.93.9-4.13-.24-.38a9.9 9.9 0 1 1 8.98 5.18Zm5.44-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07a8.1 8.1 0 0 1-2.4-1.48 9 9 0 0 1-1.66-2.07c-.17-.3 0-.46.13-.6.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.5.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
          </svg>
        </a>
      )}
    </div>
  );
}
