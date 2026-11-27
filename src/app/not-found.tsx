import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="space-y-4 max-w-md">
        <span className="text-6xl font-black text-[var(--primary)]">404</span>
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          Page Not Found
        </h2>
        <p className="text-[var(--foreground)]/70 text-sm">
          Aap jo page dhoondh rahe hain wo exist nahi karta ya URL galat type ho gaya hai.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-block bg-[var(--primary)] hover:bg-[var(--secondary)] text-white font-bold py-3 px-6 rounded-full transition-colors shadow-md text-sm"
          >
            Go Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
