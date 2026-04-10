import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast, Toaster } from "sonner";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Imię i nazwisko musi mieć min. 2 znaki" })
    .max(100, { message: "Imię i nazwisko może mieć max. 100 znaków" }),
  email: z
    .string()
    .trim()
    .email({ message: "Podaj poprawny adres email" })
    .max(255, { message: "Email może mieć max. 255 znaków" }),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) =>
        !val ||
        (val.length >= 9 &&
          val.length <= 15 &&
          /^[0-9\s\-+()]+$/.test(val)),
      {
        message:
          "Numer telefonu musi mieć 9-15 znaków i zawierać tylko cyfry, spacje, myślniki",
      }
    ),
  company: z.string().trim().optional(),
  subject: z
    .string()
    .trim()
    .min(3, { message: "Temat musi mieć min. 3 znaki" })
    .max(200, { message: "Temat może mieć max. 200 znaków" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Wiadomość musi mieć min. 10 znaków" })
    .max(2000, { message: "Wiadomość może mieć max. 2000 znaków" }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const inputClass =
  "w-full h-11 sm:h-12 px-4 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:border-transparent transition-colors text-sm";

const textareaClass =
  "w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:border-transparent transition-colors resize-none text-sm";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const webhookData = {
        name: values.name,
        email: values.email,
        phone: values.phone || "",
        company: values.company || "Klient Indywidualny",
        subject: values.subject,
        message: values.message,
      };

      const response = await fetch(
        "https://n8n.chyla.com.pl/webhook/contact-form",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(webhookData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Network response was not ok");
      }

      toast.success(
        "Dziękujemy za kontakt! Odpowiemy w ciągu 2 godzin roboczych."
      );
      reset();
    } catch {
      console.error("Form submission failed");
      toast.error(
        "Wystąpił błąd. Spróbuj ponownie lub zadzwoń: +48 733 972 525"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[hsl(var(--background))] scroll-mt-20 sm:scroll-mt-28 lg:scroll-mt-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[hsl(var(--foreground))]">
                Skontaktuj się z nami
              </h2>
              <p className="text-base sm:text-lg text-[hsl(var(--muted-foreground))]">
                Chętnie odpowiemy na wszystkie pytania i przygotujemy bezpłatną
                wycenę.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 sm:h-5 w-4 sm:w-5 text-[hsl(var(--accent))]" />
                </div>
                <div>
                  <div className="font-semibold text-[hsl(var(--foreground))] mb-1 text-sm sm:text-base">
                    Kseroserwis Chyła
                  </div>
                  <div className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
                    ul. Sygietyńskiego 7, Słupsk
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 sm:h-5 w-4 sm:w-5 text-[hsl(var(--accent))]" />
                </div>
                <div>
                  <div className="font-semibold text-[hsl(var(--foreground))] mb-1 text-sm sm:text-base">
                    Telefon
                  </div>
                  <div className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] space-y-1">
                    <div>
                      <a
                        href="tel:+48733972525"
                        className="hover:text-[hsl(var(--accent))] transition-colors"
                      >
                        733 972 525
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+48600306621"
                        className="hover:text-[hsl(var(--accent))] transition-colors"
                      >
                        600 306 621
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 sm:h-5 w-4 sm:w-5 text-[hsl(var(--accent))]" />
                </div>
                <div>
                  <div className="font-semibold text-[hsl(var(--foreground))] mb-1 text-sm sm:text-base">
                    Email
                  </div>
                  <div className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
                    <a
                      href="mailto:biuro@chyla.com.pl"
                      className="hover:text-[hsl(var(--accent))] transition-colors"
                    >
                      biuro@chyla.com.pl
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-[hsl(var(--accent))]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 sm:h-5 w-4 sm:w-5 text-[hsl(var(--accent))]" />
                </div>
                <div>
                  <div className="font-semibold text-[hsl(var(--foreground))] mb-1 text-sm sm:text-base">
                    Godziny otwarcia
                  </div>
                  <div className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
                    Pon-Pt: 8:00-17:00
                  </div>
                </div>
              </div>
            </div>

            {/* Office Image */}
            <div className="mt-6 sm:mt-8 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/src/assets/contact-office.webp"
                alt="Nowoczesne biuro Kseroserwis Chyła - profesjonalne doradztwo"
                className="w-full h-48 sm:h-56 lg:h-64 object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 sm:space-y-6"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Imię i nazwisko
                </label>
                <input
                  {...register("name")}
                  placeholder="Jan Kowalski"
                  className={inputClass}
                />
                {errors.name && (
                  <span className="text-xs text-red-500">
                    {errors.name.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Email
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="jan@firma.pl"
                  className={inputClass}
                />
                {errors.email && (
                  <span className="text-xs text-red-500">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Telefon (opcjonalnie)
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="123 456 789"
                  className={inputClass}
                />
                {errors.phone && (
                  <span className="text-xs text-red-500">
                    {errors.phone.message}
                  </span>
                )}
              </div>

              {/* Company */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Firma (opcjonalnie)
                </label>
                <input
                  {...register("company")}
                  placeholder="Nazwa firmy"
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Temat
                </label>
                <input
                  {...register("subject")}
                  placeholder="Temat wiadomości"
                  className={inputClass}
                />
                {errors.subject && (
                  <span className="text-xs text-red-500">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                  Wiadomość
                </label>
                <textarea
                  {...register("message")}
                  placeholder="W czym możemy Ci pomóc?"
                  rows={4}
                  className={textareaClass}
                />
                {errors.message && (
                  <span className="text-xs text-red-500">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 sm:h-12 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white font-medium rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-h-[44px]"
              >
                {isSubmitting ? "Wysyłanie..." : "Wyślij wiadomość"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Toaster richColors position="top-right" />
    </section>
  );
};

export default ContactForm;
