"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Clock,
  Send,
  ExternalLink,
  CheckCircle2,
  MessageCircle,
  BookOpen,
  Heart,
  ShoppingBag,
  Laptop,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { submitContactForm } from "@/actions/contact";
import SocialLinks from "@/components/common/SocialLinks";

const WA_NUMBER_RAW = "8801742413416";
const HOTLINE_RAW = "+8801742413416";
const HOTLINE_DISPLAY = "01742-413416";
const MAPS_SHORT_URL = "https://maps.app.goo.gl/RhT13S2JtbtzLyiW8";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=23.5305009,90.2230053&z=17&t=k&hl=bn&output=embed";

const TOPICS = [
  "সুপার শপ অর্ডার",
  "গ্রন্থাগার / বই",
  "ফাউন্ডেশন / সহায়তা",
  "আইটি পার্ক / কোর্স",
  "সাধারণ জিজ্ঞাসা",
];

const DEPT_LINKS = [
  {
    label: "বাছার গ্রন্থাগার",
    href: "/granthagar",
    icon: BookOpen,
    colorClass:
      "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/50",
  },
  {
    label: "বাছার ফাউন্ডেশন",
    href: "/foundation",
    icon: Heart,
    colorClass:
      "bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800/50",
  },
  {
    label: "বাছার সুপার শপ",
    href: "/super-shop",
    icon: ShoppingBag,
    colorClass:
      "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/50",
  },
  {
    label: "বাছার আইটি পার্ক",
    href: "/it-park",
    icon: Laptop,
    colorClass:
      "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800/50",
  },
];

export default function ContactUS() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    topic: TOPICS[0],
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedVia, setSubmittedVia] = useState<"discord" | "whatsapp" | null>(
    null
  );
  const [lastWaUrl, setLastWaUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitError) {
      setSubmitError("");
    }
  };

  const validatePhone = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 14;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "আপনার নাম লিখুন";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "মোবাইল বা WhatsApp নম্বর লিখুন";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 01XXXXXXXXX)";
    }
    if (!formData.message.trim()) {
      newErrors.message = "সংক্ষেপে আপনার বার্তাটি লিখুন";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWaUrl = () => {
    const text = [
      `নাম: ${formData.fullName.trim()}`,
      `মোবাইল/WhatsApp: ${formData.phone.trim()}`,
      `বিষয়: ${formData.topic}`,
      `বার্তা: ${formData.message.trim()}`,
    ].join("\n");

    return `https://wa.me/${WA_NUMBER_RAW}?text=${encodeURIComponent(text)}`;
  };

  const sendToDiscord = async () => {
    setSubmitError("");
    setIsSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", formData.fullName.trim());
      fd.append("phone", formData.phone.trim());
      fd.append("subject", formData.topic);
      fd.append("message", formData.message.trim());
      fd.append("source", "মেইন ওয়েবসাইট (/contact)");

      const result = await submitContactForm(fd);
      if (!result.success) {
        setSubmitError(
          result.error ||
            "বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
        );
        return false;
      }

      setLastWaUrl(buildWaUrl());
      setSubmittedVia("discord");
      return true;
    } catch {
      setSubmitError(
        "নেটওয়ার্ক সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা WhatsApp/কল করুন।"
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    await sendToDiscord();
  };

  const handleSendWhatsApp = () => {
    if (!validateForm()) return;
    const waUrl = buildWaUrl();
    setLastWaUrl(waUrl);
    setSubmittedVia("whatsapp");
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleReset = () => {
    setSubmittedVia(null);
    setSubmitError("");
    setFormData({
      fullName: "",
      phone: "",
      topic: TOPICS[0],
      message: "",
    });
    setErrors({});
  };

  return (
    <div className="w-full bg-slate-50/60 dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200">
      {/* 1. Compact Premium Hero */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #064e3b 100%)",
        }}
        className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(16,185,129,0.16) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/10 text-emerald-200 text-xs font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>সরাসরি যোগাযোগ · দ্রুত উত্তর</span>
          </div>

          <h1
            style={{ color: "#ffffff" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-3"
          >
            {"আমাদের সাথে "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300">
              যোগাযোগ করুন
            </span>
          </h1>

          <p
            style={{ color: "#e2e8f0" }}
            className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-7"
          >
            কোনো ঝামেলা ছাড়াই সরাসরি WhatsApp-এ মেসেজ দিন, কল করুন অথবা বাছার বাড়ি ক্যাম্পাসে চলে আসুন।
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${WA_NUMBER_RAW}?text=${encodeURIComponent(
                "BASAR Group সম্পর্কে জানতে চাই।"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "#25D366",
                color: "#ffffff",
                borderColor: "transparent",
              }}
              className="w-full sm:w-auto h-11 px-7 rounded-full text-sm font-bold hover:brightness-105 transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" />
              <span>WhatsApp-এ মেসেজ দিন</span>
            </a>

            <a
              href={`tel:${HOTLINE_RAW}`}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.50)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>কল করুন: {HOTLINE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Main Content: WhatsApp-First Form + Real Satellite Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: WhatsApp-First Message Form */}
          <div className="lg:col-span-6 bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-1.5 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>দ্রুত বার্তা পাঠান</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                WhatsApp না থাকলেও সমস্যা নেই — সরাসরি বার্তা পাঠালে আমাদের টিমের কাছে পৌঁছে যাবে, অথবা চাইলে WhatsApp-এও পাঠাতে পারবেন।
              </p>
            </div>

            {submittedVia ? (
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {submittedVia === "discord"
                      ? `ধন্যবাদ, ${formData.fullName}!`
                      : "WhatsApp চ্যাট প্রস্তুত হয়েছে"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {submittedVia === "discord"
                      ? "আপনার বার্তাটি সফলভাবে আমাদের কাছে পৌঁছেছে। আমরা দ্রুত আপনার নম্বরে যোগাযোগ করব।"
                      : "WhatsApp স্বয়ংক্রিয়ভাবে না খুললে অথবা আপনার WhatsApp না থাকলে নিচের বাটনে ক্লিক করে সরাসরি এখান থেকেই পাঠিয়ে দিন।"}
                  </p>
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300 text-left">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 justify-center pt-1">
                  {submittedVia === "whatsapp" ? (
                    <>
                      <button
                        type="button"
                        onClick={sendToDiscord}
                        disabled={isSubmitting}
                        style={{
                          backgroundColor: "#1677ff",
                          color: "#ffffff",
                        }}
                        className="h-10 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>পাঠানো হচ্ছে...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>WhatsApp ছাড়া পাঠান</span>
                          </>
                        )}
                      </button>
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: "#25D366",
                          color: "#ffffff",
                          borderColor: "transparent",
                        }}
                        className="h-10 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:brightness-105 transition-all"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                        <span>WhatsApp খুলুন</span>
                      </a>
                    </>
                  ) : (
                    <a
                      href={lastWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: "#25D366",
                        color: "#ffffff",
                        borderColor: "transparent",
                      }}
                      className="h-10 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:brightness-105 transition-all"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>WhatsApp-এও পাঠান</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-10 px-5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-[#3a3a3a] bg-white dark:bg-[#1f1f1f] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#262626] transition-colors cursor-pointer"
                  >
                    নতুন বার্তা লিখুন
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      আপনার নাম <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="যেমন: মো. করিম"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-colors ${
                        errors.fullName
                          ? "border-red-400"
                          : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      WhatsApp / মোবাইল নম্বর{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01XXXXXXXXX"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-colors ${
                        errors.phone
                          ? "border-red-400"
                          : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick Topic Pills */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    কী বিষয়ে জানতে চান?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = formData.topic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, topic }))
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                              : "bg-slate-50 dark:bg-[#1a1a1a] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#303030] hover:border-emerald-400"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    আপনার বার্তা <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="আপনার প্রশ্ন বা প্রয়োজনের কথা সংক্ষেপে লিখুন..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-colors resize-none ${
                      errors.message
                        ? "border-red-400"
                        : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      backgroundColor: "#1677ff",
                      color: "#ffffff",
                    }}
                    className="w-full sm:flex-1 shrink-0 h-11 px-5 rounded-xl text-sm font-bold hover:brightness-110 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>পাঠানো হচ্ছে...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>বার্তা পাঠান</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    disabled={isSubmitting}
                    style={{
                      backgroundColor: "#25D366",
                      color: "#ffffff",
                    }}
                    className="w-full sm:w-auto shrink-0 h-11 px-5 rounded-xl text-sm font-bold hover:brightness-105 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-70"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>WhatsApp-এ পাঠান</span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  WhatsApp না থাকলে &ldquo;বার্তা পাঠান&rdquo; বাটনে ক্লিক করুন — বার্তাটি সরাসরি আমাদের কাছে পৌঁছে যাবে।
                </p>
              </form>
            )}
          </div>

          {/* Right: Live Map + Details */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 flex items-center justify-between gap-3 border-b border-slate-100 dark:border-[#262626]">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>বাছার বাড়ি (Basar Bari)</span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ, বাংলাদেশ
                  </p>
                </div>
                <a
                  href={MAPS_SHORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "#1677ff",
                    color: "#ffffff",
                  }}
                  className="h-9 px-3.5 rounded-lg text-xs font-bold hover:brightness-110 transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>ম্যাপে খুলুন</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative h-72 sm:h-80 w-full bg-slate-100 dark:bg-[#1a1a1a]">
                <iframe
                  title="বাছার বাড়ি (Basar Bari) লোকেশন ম্যাপ"
                  src={MAPS_EMBED_URL}
                  style={{ border: 0 }}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full block"
                />
              </div>
            </div>

            {/* Hours & Social Compact Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-2.5">
                  <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    খোলার সময়
                  </h3>
                </div>
                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <p className="flex justify-between">
                    <span>শনি – বৃহস্পতি</span>
                    <span className="font-semibold">সকাল ৯ – রাত ৯</span>
                  </p>
                  <p className="flex justify-between">
                    <span>শুক্রবার</span>
                    <span className="font-semibold">বিকাল ৩ – রাত ৯</span>
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                  সোশ্যাল মিডিয়া
                </h3>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>

        {/* 4. Quick Department Shortcuts */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-[#262626]">
          <p className="text-center text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">
            নির্দিষ্ট কোনো ডিপার্টমেন্ট খুঁজছেন?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {DEPT_LINKS.map(({ label, href, icon: Icon, colorClass }) => (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-transform hover:-translate-y-0.5 ${colorClass}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
