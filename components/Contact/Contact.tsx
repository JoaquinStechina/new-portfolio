"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Whatsapp } from "@/components/Icons";
import SuitMark from "@/components/Suits/SuitMark";
import { createFoilSheet } from "@/components/Projects/foil";
import "./Contact.css";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const foil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sheet = createFoilSheet();
    sheet?.setFoil("rays", 12);
    if (foil.current) sheet?.print(foil.current);
    sheet?.dispose();
  }, []);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const EMAILJS_CONFIG = {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "",
  };

  const contactInfo = [
    {
      id: "contactInfo-1",
      icon: <Mail size={24} aria-hidden="true" />,
      text: "joaquinstechina12@gmail.com",
      href: "mailto:joaquinstechina12@gmail.com",
    },
    {
      id: "contactInfo-2",
      icon: <Whatsapp width={24} height={24} color="currentColor" />,
      text: "+54 9 3482-204125",
      href: "https://wa.me/5493482204125",
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error("Por favor completa todos los campos");
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: "joaquinstechina12@gmail.com",
        to_name: "Joaquín",
        reply_to: formData.email,
        date: new Date().toLocaleDateString("es-ES", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        EMAILJS_CONFIG.publicKey
      );

      setStatus({
        type: "success",
        message: "¡Message sent! I'll answer you soon.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      let errorMessage = "There was an error sending the message. Try again.";

      if (error instanceof Error) {
        if (error.message.includes("Por favor completa")) {
          errorMessage = error.message;
        } else if (error.message.includes("Network Error")) {
          errorMessage = "Connection error. Check your internet network.";
        }
      }

      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto grid max-w-[84rem] gap-x-16 gap-y-12 px-5 pb-24 sm:px-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center"
    >
      <div>
        <h2 className="text-[clamp(3rem,6.6vw,6rem)] leading-[0.92]">My Contact</h2>
        <p className="mt-6 max-w-[24ch] text-2xl leading-snug sm:text-3xl">
          Do you have a project in mind? Let&apos;s talk.
        </p>
        <ul className="mt-10 grid justify-items-start gap-2">
          {contactInfo.map((info) => (
            <li key={info.id} className="max-w-full">
              <a
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className="-ml-3 flex min-h-12 items-center gap-3 rounded-xl px-3 text-lg font-medium break-all transition-colors hover:bg-felt-raised"
              >
                <span className="shrink-0 text-primary">{info.icon}</span>
                {info.text}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="contact-card">
        <div ref={foil} className="contact-foil" aria-hidden="true" />
        <div className="contact-head">
          <h3>Your move</h3>
          <SuitMark suit="frontend" />
          <SuitMark suit="backend" />
          <SuitMark suit="design" />
        </div>
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name here"
            required
            disabled={loading}
          />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email@here.com"
            required
            disabled={loading}
          />
        </div>

        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="How can I help you?"
            required
            disabled={loading}
          />
        </div>

        <div className="grid">
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                <Send aria-hidden="true" />
                Send Message
              </>
            )}
          </Button>
          <div role="status" className="contact-status" data-type={status.type}>
            {status.type && (
              <p>
                {status.type === "success" ? (
                  <CheckCircle aria-hidden="true" />
                ) : (
                  <AlertCircle aria-hidden="true" />
                )}
                {status.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
};

export default Contact;
