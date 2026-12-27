"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  UserPlus,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { submitContactForm } from "@/actions/contact";

const WA_NUMBER_RAW = "8801742413416";

const PLAN_OPTIONS = [
  { id: "student", label: "শিক্ষার্থী (৳১০০ জামানত)" },
  { id: "general", label: "সাধারণ (৳২০০ জামানত)" },
];

export default function MembershipApplyForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    plan: PLAN_OPTIONS[0].label,
    institution: "",
    address: "",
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
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitError) setSubmitError("");
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.fullName.trim()) next.fullName = "আপনার পূর্ণ নাম লিখুন";
    const digits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      next.phone = "মোবাইল বা WhatsApp নম্বর লিখুন";
    } else if (digits.length < 10 || digits.length > 14) {
      next.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন";
    }
    if (!formData.address.trim()) next.address = "আপনার ঠিকানা লিখুন";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMessage = () =>
    [
      `সদস্যপদের ধরন: ${formData.plan}`,
      formData.institution.trim()
        ? `শিক্ষাপ্রতিষ্ঠান / পেশা: ${formData.institution.trim()}`
        : null,
      `ঠিকানা: ${formData.address.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const buildWaUrl = () => {
    const text = [
      `বাছার গ্রন্থাগার — সদস্যপদ আবেদন`,
      `নাম: ${formData.fullName.trim()}`,
      `মোবাইল/WhatsApp: ${formData.phone.trim()}`,
      buildMessage(),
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
      fd.append("subject", `সদস্যপদ আবেদন — ${formData.plan}`);
      fd.append("message", buildMessage());
      fd.append("source", "গ্রন্থাগার সদস্যপদ (/granthagar/membership)");

      const res = await submitContactForm(fd);
      if (!res.success) {
        setSubmitError(
          res.error || "আবেদন পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
        );
        return false;
      }
      setLastWaUrl(buildWaUrl());
      setSubmittedVia("discord");
      return true;
    } catch {
      setSubmitError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন বা WhatsApp করুন।");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await sendToDiscord();
  };

  const handleWhatsApp = () => {
    if (!validate()) return;
    const url = buildWaUrl();
    setLastWaUrl(url);
    setSubmittedVia("whatsapp");
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleReset = () => {
    setSubmittedVia(null);
    setSubmitError("");
    setErrors({});
    setFormData({
      fullName: "",
      phone: "",
      plan: PLAN_OPTIONS[0].label,
      institution: "",
      address: "",
    });
  };

  return (
    <div
      id="apply"
      className="scroll-mt-24 bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 sm:p-8 shadow-sm mb-12"
    >
      <div className="mb-6 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-2">
          <UserPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>সদস্যপদ আবেদন ফর্ম</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          তথ্য দিয়ে সাবমিট করলেই আমাদের টিম দ্রুত যোগাযোগ করে আপনার সদস্যপদ নিশ্চিত করবে।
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
                : "WhatsApp আবেদন প্রস্তুত হয়েছে"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {submittedVia === "discord"
                ? "আপনার সদস্যপদের আবেদন সফলভাবে পৌঁছেছে। শীঘ্রই আপনার নম্বরে যোগাযোগ করা হবে।"
                : "WhatsApp না থাকলে বা স্বয়ংক্রিয়ভাবে না খুললে নিচের বাটন থেকে সরাসরি পাঠিয়ে দিন।"}
            </p>
          </div>
          {submitError && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300 text-left">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 justify-center">
            {submittedVia === "whatsapp" ? (
              <>
                <button
                  type="button"
                  onClick={sendToDiscord}
                  disabled={isSubmitting}
                  style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
                  className="h-10 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>WhatsApp ছাড়া পাঠান</span>
                </button>
                <a
                  href={lastWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "#25D366", color: "#ffffff" }}
                  className="h-10 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-105 transition-all"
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
                style={{ backgroundColor: "#25D366", color: "#ffffff" }}
                className="h-10 px-5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-105 transition-all"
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
              নতুন আবেদন
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="member-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                পূর্ণ নাম <span className="text-red-500">*</span>
              </label>
              <input
                id="member-name"
                name="fullName"
                type="text"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="যেমন: রাশেদুল ইসলাম"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                  errors.fullName ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
                }`}
              />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="member-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                মোবাইল / WhatsApp নম্বর <span className="text-red-500">*</span>
              </label>
              <input
                id="member-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01XXXXXXXXX"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                  errors.phone ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
                }`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                সদস্যপদের ধরন
              </span>
              <div className="flex flex-wrap gap-2">
                {PLAN_OPTIONS.map((opt) => {
                  const active = formData.plan === opt.label;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, plan: opt.label }))}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                          : "bg-slate-50 dark:bg-[#1a1a1a] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#303030] hover:border-emerald-400"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="member-inst" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                শিক্ষাপ্রতিষ্ঠান / পেশা <span className="text-slate-400 font-normal">(ঐচ্ছিক)</span>
              </label>
              <input
                id="member-inst"
                name="institution"
                type="text"
                value={formData.institution}
                onChange={handleChange}
                placeholder="যেমন: শ্রীনগর সরকারি কলেজ"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-[#303030] text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="member-address" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              ঠিকানা <span className="text-red-500">*</span>
            </label>
            <input
              id="member-address"
              name="address"
              type="text"
              autoComplete="street-address"
              value={formData.address}
              onChange={handleChange}
              placeholder="উদা: উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                errors.address ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
              }`}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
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
              style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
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
                  <span>আবেদন পাঠান</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              disabled={isSubmitting}
              style={{ backgroundColor: "#25D366", color: "#ffffff" }}
              className="w-full sm:w-auto shrink-0 h-11 px-5 rounded-xl text-sm font-bold hover:brightness-105 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-70"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>WhatsApp-এ পাঠান</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
