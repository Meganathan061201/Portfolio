"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, MapPin, Clock, Phone } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/common/Icons";
import { personalInfo } from "@/data/portfolioData";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Contact form submission data:", data);
    setIsSubmitting(false);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-12 border-t border-border-custom scroll-mt-20">
      <div className="max-w-5xl mx-auto flex flex-col gap-10 w-full">
        {/* Header */}
        <div className="space-y-3">
          <span className="text-base font-bold text-primary uppercase tracking-widest">Connect</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-main">
            Get In Touch
          </h2>
          <p className="text-text-muted text-lg max-w-2xl">
            Have a project design, API migration task, or employment opportunity? Drop a line to discuss collaboration details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Side: Contact Form Card */}
          <div className="md:col-span-7 bg-bg-card border border-border-custom p-6 sm:p-8 rounded-2xl shadow-sm">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  {/* Name & Email Group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-text-main uppercase tracking-wide">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        {...register("name")}
                        placeholder="Jane Doe"
                        className={`w-full bg-bg-base text-base text-text-main px-4 py-2.5 rounded-xl border ${
                          errors.name ? "border-red-500 focus:border-red-500" : "border-border-custom focus:border-primary"
                        } focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 font-medium">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-text-main uppercase tracking-wide">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="jane@example.com"
                        className={`w-full bg-bg-base text-base text-text-main px-4 py-2.5 rounded-xl border ${
                          errors.email ? "border-red-500 focus:border-red-500" : "border-border-custom focus:border-primary"
                        } focus:outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-bold text-text-main uppercase tracking-wide">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      {...register("subject")}
                      placeholder="Collaboration Inquiry"
                      className={`w-full bg-bg-base text-base text-text-main px-4 py-2.5 rounded-xl border ${
                        errors.subject ? "border-red-500 focus:border-red-500" : "border-border-custom focus:border-primary"
                      } focus:outline-none transition-colors`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-500 font-medium">{errors.subject.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-text-main uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      {...register("message")}
                      placeholder="Describe your project requirements or work opportunities in detail..."
                      className={`w-full bg-bg-base text-base text-text-main px-4 py-2.5 rounded-xl border ${
                        errors.message ? "border-red-500 focus:border-red-500" : "border-border-custom focus:border-primary"
                      } focus:outline-none transition-colors resize-none`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 font-medium">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white text-base font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-primary/10 disabled:opacity-75 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Sending message..." : "Send Message"}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center flex flex-col items-center space-y-4"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                  <h3 className="text-xl font-bold text-text-main">Message Transmitted</h3>
                  <p className="text-base text-text-muted max-w-sm leading-relaxed">
                    Thank you for reaching out! Your submission was processed successfully. I will review the content and respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-primary hover:underline pt-2 cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side: Social links / SLAs */}
          <div className="md:col-span-5 space-y-6">
            {/* Quick Stats / SLAs */}
            <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-4 shadow-sm">
              <h4 className="font-bold text-text-main text-xs uppercase tracking-wider flex items-center space-x-2 border-b border-border-custom pb-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Response SLA</span>
              </h4>
              <div className="space-y-3 text-sm text-text-muted leading-relaxed">
                <p>
                  <strong>Typical Response:</strong> Under 24 hours for standard business inquiries.
                </p>
                <div className="flex items-center space-x-2 text-xs">
                  <MapPin className="w-4 h-4 text-text-muted" />
                  <span>Operating out of Vaniyambadi, Tamil Nadu (IST).</span>
                </div>
              </div>
            </div>

            {/* Social Profiles Grid */}
            <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-4 shadow-sm">
              <h4 className="font-bold text-text-main text-xs uppercase tracking-wider flex items-center space-x-2 border-b border-border-custom pb-2">
                <Mail className="w-4 h-4 text-accent" />
                <span>Direct Connections</span>
              </h4>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 rounded-xl border border-border-custom bg-bg-base text-text-muted hover:text-primary hover:border-primary transition-all group"
                >
                  <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">GitHub</span>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 rounded-xl border border-border-custom bg-bg-base text-text-muted hover:text-primary hover:border-primary transition-all group"
                >
                  <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">LinkedIn</span>
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 rounded-xl border border-border-custom bg-bg-base text-text-muted hover:text-primary hover:border-primary transition-all group"
                >
                  <Twitter className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">Twitter</span>
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center space-x-2 p-3 rounded-xl border border-border-custom bg-bg-base text-text-muted hover:text-primary hover:border-primary transition-all group"
                >
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">Email</span>
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center space-x-2 p-3 rounded-xl border border-border-custom bg-bg-base text-text-muted hover:text-primary hover:border-primary transition-all group"
                >
                  <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">{personalInfo.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
