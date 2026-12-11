import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z
    .string()
    .trim()
    .max(100, "Subject must be less than 100 characters")
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          subject: data.subject || "Portfolio Inquiry",
          message: data.message,
          time: new Date().toLocaleString(),
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setIsSent(true);
      reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitError(
        "Failed to send message. Please try again or email directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#FFF8E5] w-full py-20 md:py-32 px-4 md:px-[50px] flex justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-[1350px] relative z-10">
        {/* Top Row: Title on Left, Short Note on Right */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-6">
          <div>
            <span className="block font-[Amiko] font-bold text-[11px] md:text-xs uppercase tracking-[0.15em] text-[#F28C38] mb-3">
              Get In Touch
            </span>
            <h2 className="font-[Anton] text-[52px] md:text-[82px] leading-[0.95] uppercase text-[#234A5C]">
              Contact Me
            </h2>
          </div>

          <p className="font-[Amiko] font-semibold text-[16px] md:text-[19px] text-[#234A5C] max-w-[440px] border-l-4 md:border-l-0 md:border-r-4 border-[#F28C38] pl-4 md:pl-0 md:pr-5 md:text-right">
            Have a project in mind, a freelance opportunity, or a role to
            discuss?{" "}
            <span className="text-[#F28C38] font-bold">
              Send a message and let’s talk.
            </span>
          </p>
        </div>

        {isSent ? (
          <div className="border-t-2 border-b-2 border-[#3F605D]/40 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="block font-[Amiko] text-[11px] font-bold uppercase tracking-[0.15em] text-[#F28C38] mb-2">
                Delivered
              </span>
              <h3 className="font-[Anton] text-[32px] md:text-[42px] uppercase text-[#234A5C] leading-none mb-2">
                Message Received
              </h3>
              <p className="font-[Amiko] text-[15px] text-[#3F605D] font-semibold">
                Thanks for reaching out — I’ll review your note and get back to
                you shortly.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsSent(false)}
              className="inline-flex items-center justify-center rounded-full bg-[#234A5C] px-8 py-3.5 font-[Amiko] text-[12px] font-bold uppercase tracking-[0.15em] text-[#FFF8E5] transition-all duration-300 hover:bg-[#F28C38] cursor-pointer"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="w-full" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
              {/* Left Column Inputs */}
              <div className="flex flex-col gap-10">
                <div className="flex flex-col">
                  <label
                    htmlFor="name"
                    className="font-[Amiko] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.12em] text-[#234A5C] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    placeholder="Lana Shotashvili"
                    className={`w-full bg-transparent border-b-2 ${
                      errors.name ? "border-red-500" : "border-[#234A5C]/45"
                    } py-3 font-[Amiko] text-[15px] md:text-[16px] font-medium text-[#234A5C] placeholder:text-[#234A5C]/50 focus:border-[#F28C38] focus:outline-none transition-colors duration-300`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-[Amiko] text-[12px] font-semibold text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="email"
                    className="font-[Amiko] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.12em] text-[#234A5C] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="hello@example.com"
                    className={`w-full bg-transparent border-b-2 ${
                      errors.email ? "border-red-500" : "border-[#234A5C]/45"
                    } py-3 font-[Amiko] text-[15px] md:text-[16px] font-medium text-[#234A5C] placeholder:text-[#234A5C]/50 focus:border-[#F28C38] focus:outline-none transition-colors duration-300`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-[Amiko] text-[12px] font-semibold text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="subject"
                    className="font-[Amiko] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.12em] text-[#234A5C] mb-2"
                  >
                    Subject / Project Type
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    placeholder="Web Development / Collaboration"
                    className={`w-full bg-transparent border-b-2 ${
                      errors.subject ? "border-red-500" : "border-[#234A5C]/45"
                    } py-3 font-[Amiko] text-[15px] md:text-[16px] font-medium text-[#234A5C] placeholder:text-[#234A5C]/50 focus:border-[#F28C38] focus:outline-none transition-colors duration-300`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 font-[Amiko] text-[12px] font-semibold text-red-600">
                      {errors.subject.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column Message Input */}
              <div className="flex flex-col justify-between">
                <div className="flex flex-col h-full">
                  <label
                    htmlFor="message"
                    className="font-[Amiko] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.12em] text-[#234A5C] mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    {...register("message")}
                    placeholder="Tell me about your project, timeline, or idea..."
                    className={`w-full flex-1 bg-transparent border-b-2 ${
                      errors.message ? "border-red-500" : "border-[#234A5C]/45"
                    } py-3 font-[Amiko] text-[15px] md:text-[16px] font-medium text-[#234A5C] placeholder:text-[#234A5C]/50 focus:border-[#F28C38] focus:outline-none transition-colors duration-300 resize-none`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-[Amiko] text-[12px] font-semibold text-red-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom-Right Orange Pill Button */}
            <div className="mt-12 flex flex-col sm:flex-row items-end sm:items-center justify-end gap-4">
              {submitError && (
                <span className="font-[Amiko] text-[13px] font-semibold text-red-600">
                  {submitError}
                </span>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-[#F28C38] px-11 py-4 font-[Amiko] text-[12px] font-bold uppercase tracking-[0.15em] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#234A5C] hover:shadow-lg disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
