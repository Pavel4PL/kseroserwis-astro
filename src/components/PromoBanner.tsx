import { useState, useEffect, useRef } from "react";
import { Phone, Mail, Sparkles, X } from "lucide-react";
import { toast, Toaster } from "sonner";
import { supabase } from "@/lib/supabase";
import confetti from "canvas-confetti";
import bizhubC251i from "@/assets/products/bizhub-c251i-nobg.webp";

const PromoBanner = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const bannerShown = sessionStorage.getItem("promoBannerShown");
    if (!bannerShown) {
      const outerTimer = setTimeout(() => {
        setIsOpen(true);
        const innerTimer = setTimeout(() => setIsAnimating(true), 100);
        return () => clearTimeout(innerTimer);
      }, 18000);
      return () => clearTimeout(outerTimer);
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsAnimating(false);
    const timer = setTimeout(() => {
      setIsOpen(false);
      sessionStorage.setItem("promoBannerShown", "true");
    }, 200);
    return () => clearTimeout(timer);
  };

  // Expose handleClose via dialog onClose to clean up when ESC pressed
  const handleDialogClose = () => {
    setIsAnimating(false);
    setIsOpen(false);
    sessionStorage.setItem("promoBannerShown", "true");
  };

  const fireConfetti = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    };

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ["#00b4d8", "#0077b6", "#023e8a"],
    });
    fire(0.2, {
      spread: 60,
      colors: ["#00b4d8", "#48cae4", "#90e0ef"],
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ["#00b4d8", "#0096c7", "#48cae4"],
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ["#caf0f8", "#ade8f4", "#90e0ef"],
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ["#00b4d8", "#0077b6"],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: `Zapytanie o ofertę: Konica Minolta bizhub C250i / C300i / C360i (poleasingowe) - od 5 800 zł netto`,
          subject: "Zapytanie o ofertę - bizhub C250i/C300i/C360i",
        },
      });

      if (error) throw error;

      fireConfetti();

      toast.success("Dziękujemy za zainteresowanie!", {
        description: "Skontaktujemy się z Tobą w ciągu 24 godzin.",
      });

      const closeTimer = setTimeout(() => {
        handleClose();
      }, 1500);

      return () => clearTimeout(closeTimer);
    } catch {
      console.error("Form submission failed");
      toast.error("Błąd wysyłania", {
        description: "Spróbuj ponownie lub zadzwoń do nas bezpośrednio.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        className="w-full max-w-[calc(100vw-2rem)] sm:max-w-md p-0 bg-transparent border-0 shadow-none backdrop:bg-black/50"
        aria-label="Oferta promocyjna - Konica Minolta bizhub"
      >
        {/* Glow background */}
        <div
          className={`absolute inset-0 -z-10 transition-all duration-700 ${
            isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--accent))]/20 via-[hsl(var(--primary))]/10 to-[hsl(var(--accent))]/20 blur-3xl animate-pulse" />
        </div>

        {/* Main card */}
        <div
          className={`relative bg-gradient-to-br from-[hsl(var(--background))] via-[hsl(var(--background))] to-[hsl(var(--muted))] rounded-xl overflow-hidden border border-[hsl(var(--accent))]/20 shadow-2xl transition-all duration-500 ${
            isAnimating
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-8 scale-95"
          }`}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute -inset-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 animate-[shimmer_3s_ease-in-out_infinite]"
              style={{ animationDelay: "1s" }}
            />
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-[hsl(var(--accent))]/40 rounded-full animate-[float_4s_ease-in-out_infinite]"
                style={{
                  left: `${20 + i * 20}%`,
                  top: `${25 + (i % 2) * 30}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 rounded-full bg-[hsl(var(--background))]/80 backdrop-blur-sm p-1.5 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--background))] hover:scale-110 transition-all duration-200 shadow-lg min-w-[32px] min-h-[32px] flex items-center justify-center"
            aria-label="Zamknij"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="relative p-4 sm:p-5">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-1.5 bg-gradient-to-r from-[hsl(var(--accent))] to-cyan-500 text-white px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold mb-3 shadow-lg shadow-[hsl(var(--accent))]/25 transition-all duration-500 delay-200 ${
                isAnimating
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              }`}
            >
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>Okazja dnia!</span>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
              </span>
            </div>

            {/* Product image */}
            <div
              className={`flex justify-center mb-3 transition-all duration-700 delay-300 ${
                isAnimating
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--accent))]/20 to-transparent blur-xl scale-125 opacity-50 group-hover:opacity-75 transition-opacity" />
                <img
                  src={bizhubC251i.src}
                  alt="Konica Minolta bizhub C250i"
                  className="relative h-28 sm:h-36 object-contain drop-shadow-xl transform hover:scale-105 hover:-rotate-2 transition-all duration-500"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-3 bg-black/20 blur-lg rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
              </div>
            </div>

            {/* Product info */}
            <div
              className={`text-center mb-3 transition-all duration-700 delay-400 ${
                isAnimating
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-sm sm:text-lg font-bold text-[hsl(var(--foreground))] mb-1">
                Konica Minolta bizhub C250i / C300i / C360i
              </h3>
              <p className="text-[hsl(var(--muted-foreground))] text-xs mb-2">
                Seria i-Series • ~30 000 wydruków • Bardzo dobry stan
              </p>

              <div className="relative inline-block">
                <div className="flex items-center justify-center gap-2">
                  <span className="relative text-xl sm:text-3xl font-bold bg-gradient-to-r from-[hsl(var(--accent))] via-cyan-400 to-[hsl(var(--accent))] bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_ease-in-out_infinite]">
                    od 5 800 zł
                  </span>
                  <span className="text-[hsl(var(--muted-foreground))] text-xs">
                    netto
                  </span>
                </div>
                <div className="absolute inset-0 bg-[hsl(var(--accent))]/10 blur-xl -z-10" />
              </div>
              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">
                (7 134 zł brutto)
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className={`space-y-2 transition-all duration-700 delay-500 ${
                isAnimating
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <input
                type="text"
                placeholder="Imię i nazwisko"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full h-10 sm:h-9 px-3 text-sm bg-[hsl(var(--background))]/80 backdrop-blur-sm border border-[hsl(var(--border))]/50 focus:border-[hsl(var(--accent))]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]/30 transition-colors"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="email"
                  inputMode="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="h-10 sm:h-9 px-3 text-sm bg-[hsl(var(--background))]/80 backdrop-blur-sm border border-[hsl(var(--border))]/50 focus:border-[hsl(var(--accent))]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]/30 transition-colors"
                />
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="Telefon"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="h-10 sm:h-9 px-3 text-sm bg-[hsl(var(--background))]/80 backdrop-blur-sm border border-[hsl(var(--border))]/50 focus:border-[hsl(var(--accent))]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]/30 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full h-10 sm:h-9 text-sm bg-gradient-to-r from-[hsl(var(--accent))] to-cyan-500 hover:from-cyan-500 hover:to-[hsl(var(--accent))] text-white shadow-lg shadow-[hsl(var(--accent))]/25 hover:shadow-[hsl(var(--accent))]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 min-h-[44px] rounded-lg font-medium disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Wysyłanie...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" />
                    Zapytaj o ofertę
                  </>
                )}
              </button>
            </form>

            {/* Contact links */}
            <div
              className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-3 text-xs text-[hsl(var(--muted-foreground))] transition-all duration-700 delay-600 ${
                isAnimating
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <a
                href="tel:+48733972525"
                className="flex items-center gap-1 hover:text-[hsl(var(--accent))] transition-colors py-1"
              >
                <Phone className="h-3 w-3" />
                733 972 525
              </a>
              <a
                href="mailto:biuro@chyla.com.pl"
                className="flex items-center gap-1 hover:text-[hsl(var(--accent))] transition-colors py-1"
              >
                <Mail className="h-3 w-3" />
                biuro@chyla.com.pl
              </a>
            </div>
          </div>
        </div>
      </dialog>
      <Toaster richColors position="top-right" />
    </>
  );
};

export default PromoBanner;
