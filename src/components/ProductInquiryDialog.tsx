import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast, Toaster } from "sonner";
import { X } from "lucide-react";
import { supabase } from "@/lib/supabase";

const inquiryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Imię i nazwisko musi mieć min. 2 znaki" })
    .max(100, { message: "Imię i nazwisko może mieć max. 100 znaków" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email jest wymagany" })
    .email({ message: "Podaj poprawny adres email" })
    .max(255, { message: "Email może mieć max. 255 znaków" }),
  phone: z
    .string()
    .trim()
    .min(9, { message: "Numer telefonu musi mieć min. 9 cyfr" })
    .max(15, { message: "Numer telefonu może mieć max. 15 znaków" })
    .regex(/^[0-9\s\-+()]+$/, {
      message:
        "Numer telefonu może zawierać tylko cyfry, spacje i myślniki",
    }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Wiadomość musi mieć min. 10 znaków" })
    .max(2000, { message: "Wiadomość może mieć max. 2000 znaków" }),
});

type InquiryFormData = z.infer<typeof inquiryFormSchema>;

interface ProductInquiryDialogProps {
  productName: string;
}

const inputClass =
  "w-full h-11 px-4 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:border-transparent transition-colors text-sm";

const textareaClass =
  "w-full px-4 py-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] focus:border-transparent transition-colors resize-none text-sm";

const ProductInquiryDialog = ({ productName }: ProductInquiryDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    mode: "onBlur",
  });

  const generateDefaultMessage = () => {
    return `Dzień dobry,\n\nJestem zainteresowany/a urządzeniem ${productName}.\n\nProszę o kontakt w celu omówienia szczegółów.\n\nPozdrawiam`;
  };

  const openDialog = () => {
    setValue("message", generateDefaultMessage());
    setIsOpen(true);
  };

  const closeDialog = () => {
    setIsOpen(false);
    reset();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  // Close on backdrop click
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) return;
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) closeDialog();
  };

  const onSubmit = async (data: InquiryFormData) => {
    try {
      const emailData = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        subject: `Zapytanie o ${productName}`,
      };

      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: emailData,
      });

      if (error) throw error;

      toast.success("Dziękujemy za zapytanie! Skontaktujemy się wkrótce.");
      closeDialog();
    } catch {
      console.error("Form submission failed");
      toast.error(
        "Wystąpił błąd podczas wysyłania zapytania. Spróbuj ponownie."
      );
    }
  };

  return (
    <>
      <button
        onClick={openDialog}
        className="inline-flex items-center justify-center px-6 py-3 bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white font-medium rounded-lg transition-colors min-h-[44px]"
      >
        Zapytaj o produkt
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleDialogClick}
        onClose={closeDialog}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-0 bg-[hsl(var(--background))] shadow-2xl backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">
                Zapytanie o urządzenie
              </h2>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                {productName}
              </p>
            </div>
            <button
              onClick={closeDialog}
              className="p-2 rounded-full text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
              aria-label="Zamknij"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            {/* Name */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                Imię i nazwisko <span className="text-red-500">*</span>
              </label>
              <input
                {...register("name")}
                placeholder="Jan Kowalski"
                className={inputClass}
              />
              {errors.name && (
                <span className="text-xs text-red-500">{errors.name.message}</span>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="jan.kowalski@firma.pl"
                className={inputClass}
              />
              {errors.email && (
                <span className="text-xs text-red-500">{errors.email.message}</span>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                Telefon <span className="text-red-500">*</span>
              </label>
              <input
                {...register("phone")}
                type="tel"
                placeholder="123 456 789"
                className={inputClass}
              />
              {errors.phone && (
                <span className="text-xs text-red-500">{errors.phone.message}</span>
              )}
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-[hsl(var(--foreground))]">
                Wiadomość <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("message")}
                rows={8}
                placeholder="Twoja wiadomość..."
                className={textareaClass}
              />
              {errors.message && (
                <span className="text-xs text-red-500">{errors.message.message}</span>
              )}
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Możesz edytować wiadomość lub zostawić wygenerowaną automatycznie.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-4 border-t border-[hsl(var(--border))]">
              <button
                type="button"
                onClick={closeDialog}
                className="px-5 py-2.5 text-sm border border-[hsl(var(--border))] rounded-lg text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
              >
                Anuluj
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 text-sm bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
      <Toaster richColors position="top-right" />
    </>
  );
};

export default ProductInquiryDialog;
