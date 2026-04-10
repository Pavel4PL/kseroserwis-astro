import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";

const COOKIE_CONSENT_KEY = "cookie-consent";

type ConsentStatus = "accepted" | "rejected" | null;

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY) as ConsentStatus;
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        setTimeout(() => setIsAnimating(true), 50);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    closeBanner();
  };

  const handleReject = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "rejected");
    closeBanner();
  };

  const closeBanner = () => {
    setIsAnimating(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-300 ${
        isAnimating ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <div className="relative bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl shadow-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon & Text */}
            <div className="flex items-start gap-3 flex-1">
              <div className="w-10 h-10 rounded-lg bg-[hsl(var(--accent))]/10 flex items-center justify-center flex-shrink-0">
                <Cookie className="h-5 w-5 text-[hsl(var(--accent))]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-[hsl(var(--foreground))] text-sm sm:text-base">
                  Ta strona używa plików cookies
                </h3>
                <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Używamy plików cookies, aby zapewnić najlepsze doświadczenia
                  na naszej stronie. Pomagają nam analizować ruch i
                  personalizować treści.{" "}
                  <a
                    href="/polityka-prywatnosci"
                    className="text-[hsl(var(--accent))] hover:underline"
                  >
                    Dowiedz się więcej
                  </a>
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleReject}
                className="flex-1 sm:flex-initial px-4 py-2 text-xs sm:text-sm border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
              >
                Odrzuć
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 sm:flex-initial px-4 py-2 text-xs sm:text-sm bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white rounded-lg transition-colors"
              >
                Akceptuję
              </button>
            </div>

            {/* Close button (mobile) */}
            <button
              onClick={handleReject}
              className="absolute top-2 right-2 sm:hidden p-1.5 rounded-full text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
              aria-label="Zamknij"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
