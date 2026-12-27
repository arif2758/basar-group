"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Calendar,
  Clock,
  BookOpen,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Info,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { submitContactForm } from "@/actions/contact";

const WA_NUMBER_RAW = "8801742413416";

interface IncomingBook {
  id: number;
  title: string;
  author: string;
  requestedBy: string;
  expectedDate: string;
  status: string;
}

const INCOMING_BOOKS: IncomingBook[] = [
  {
    id: 1,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    requestedBy: "স্থানীয় পাঠক",
    expectedDate: "১০ জানুয়ারি, ২০২৭",
    status: "নিশ্চিত হয়েছে",
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    requestedBy: "মাহমুদ হাসান",
    expectedDate: "১৫ জানুয়ারি, ২০২৭",
    status: "পথে রয়েছে",
  },
  {
    id: 3,
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen Covey",
    requestedBy: "আয়েশা সিদ্দিকা",
    expectedDate: "২০ জানুয়ারি, ২০২৭",
    status: "প্রক্রিয়াধীন",
  },
];

const RequestBook: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"request" | "incoming">("request");
  const [prebookedTitle, setPrebookedTitle] = useState("");

  const handlePrebook = (book: IncomingBook) => {
    setPrebookedTitle(`${book.title} — ${book.author}`);
    setActiveTab("request");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-7 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            বইয়ের অনুরোধ ও পরামর্শ
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            আপনার পছন্দের বইটি গ্রন্থাগারে খুঁজে পাচ্ছেন না? অনুরোধ জানান, আমরা সংগ্রহে যুক্ত করার সর্বোচ্চ চেষ্টা করব।
          </p>
        </div>

        {/* Tabs Card */}
        <div className="bg-white dark:bg-[#141414] rounded-2xl border border-slate-200 dark:border-[#303030] shadow-xs overflow-hidden">
          <div className="flex bg-slate-50/70 dark:bg-[#1a1a1a]/60 border-b border-slate-200 dark:border-[#262626]">
            <button
              type="button"
              onClick={() => setActiveTab("request")}
              className={`flex-1 py-3.5 px-4 sm:px-6 font-bold text-xs sm:text-sm transition-colors border-b-2 cursor-pointer ${
                activeTab === "request"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-[#141414]"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              নতুন বইয়ের অনুরোধ
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("incoming")}
              className={`flex-1 py-3.5 px-4 sm:px-6 font-bold text-xs sm:text-sm transition-colors border-b-2 cursor-pointer ${
                activeTab === "incoming"
                  ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-[#141414]"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              শীঘ্রই আসছে এমন বই
            </button>
          </div>

          <div className="p-5 sm:p-8">
            {activeTab === "request" ? (
              <RequestForm
                initialBook={prebookedTitle}
                onClearInitial={() => setPrebookedTitle("")}
              />
            ) : (
              <IncomingBooks books={INCOMING_BOOKS} onPrebook={handlePrebook} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function RequestForm({
  initialBook,
  onClearInitial,
}: {
  initialBook: string;
  onClearInitial: () => void;
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    title: initialBook ? initialBook.split(" — ")[0] : "",
    author: initialBook ? initialBook.split(" — ")[1] || "" : "",
    category: "",
    priority: "সাধারণ",
    reason: "",
    extra: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedVia, setSubmittedVia] = useState<"discord" | "whatsapp" | null>(
    null
  );
  const [lastWaUrl, setLastWaUrl] = useState("");

  React.useEffect(() => {
    if (initialBook) {
      const [t, a] = initialBook.split(" — ");
      setFormData((prev) => ({ ...prev, title: t || "", author: a || "" }));
      onClearInitial();
    }
  }, [initialBook, onClearInitial]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitError) setSubmitError("");
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.fullName.trim()) next.fullName = "আপনার নাম লিখুন";
    const digits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      next.phone = "মোবাইল বা WhatsApp নম্বর লিখুন";
    } else if (digits.length < 10 || digits.length > 14) {
      next.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন";
    }
    if (!formData.title.trim()) next.title = "বইয়ের নাম লিখুন";
    if (!formData.author.trim()) next.author = "লেখকের নাম লিখুন";
    if (!formData.reason.trim()) next.reason = "সংক্ষেপে প্রয়োজনের কারণ লিখুন";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMessage = () =>
    [
      `বইয়ের নাম: ${formData.title.trim()}`,
      `লেখক: ${formData.author.trim()}`,
      formData.category ? `ক্যাটাগরি: ${formData.category}` : null,
      `অগ্রাধিকার: ${formData.priority}`,
      `প্রয়োজনের কারণ: ${formData.reason.trim()}`,
      formData.extra.trim() ? `অতিরিক্ত তথ্য: ${formData.extra.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const buildWaUrl = () => {
    const text = [
      `বাছার গ্রন্থাগার — নতুন বইয়ের অনুরোধ`,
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
      fd.append("subject", `বইয়ের অনুরোধ — ${formData.title.trim()}`);
      fd.append("message", buildMessage());
      fd.append("source", "গ্রন্থাগার বই অনুরোধ (/granthagar/request-book)");

      const res = await submitContactForm(fd);
      if (!res.success) {
        setSubmitError(
          res.error || "অনুরোধ পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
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
      title: "",
      author: "",
      category: "",
      priority: "সাধারণ",
      reason: "",
      extra: "",
    });
  };

  if (submittedVia) {
    return (
      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-6 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            {submittedVia === "discord"
              ? `ধন্যবাদ, ${formData.fullName}!`
              : "WhatsApp অনুরোধ প্রস্তুত হয়েছে"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {submittedVia === "discord"
              ? "আপনার বইয়ের অনুরোধ সফলভাবে পৌঁছেছে। বইটি সংগ্রহে যুক্ত হলে আমরা জানাব।"
              : "WhatsApp না থাকলে বা না খুললে নিচের বাটন থেকে সরাসরি পাঠিয়ে দিন।"}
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
            আরেকটি অনুরোধ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
          নতুন বইয়ের অনুরোধ ফর্ম
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
          তথ্য দিয়ে সাবমিট করলেই অনুরোধটি সরাসরি আমাদের টিমের কাছে পৌঁছে যাবে।
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="req-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              আপনার নাম <span className="text-red-500">*</span>
            </label>
            <input
              id="req-name"
              name="fullName"
              type="text"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="যেমন: মাহমুদ হাসান"
              className={`w-full px-3.5 py-2.5 border rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                errors.fullName ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
              }`}
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="req-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              মোবাইল / WhatsApp নম্বর <span className="text-red-500">*</span>
            </label>
            <input
              id="req-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="01XXXXXXXXX"
              className={`w-full px-3.5 py-2.5 border rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                errors.phone ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
              }`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="req-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              বইয়ের নাম <span className="text-red-500">*</span>
            </label>
            <input
              id="req-title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="বইয়ের নাম লিখুন"
              className={`w-full px-3.5 py-2.5 border rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                errors.title ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
              }`}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="req-author" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              লেখকের নাম <span className="text-red-500">*</span>
            </label>
            <input
              id="req-author"
              name="author"
              type="text"
              value={formData.author}
              onChange={handleChange}
              placeholder="লেখকের নাম লিখুন"
              className={`w-full px-3.5 py-2.5 border rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${
                errors.author ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
              }`}
            />
            {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="req-category" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              ক্যাটাগরি
            </label>
            <select
              id="req-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-[#303030] rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            >
              <option value="">ক্যাটাগরি নির্বাচন করুন</option>
              <option value="ফিকশন">ফিকশন</option>
              <option value="নন-ফিকশন">নন-ফিকশন</option>
              <option value="বিজ্ঞান ও প্রযুক্তি">বিজ্ঞান ও প্রযুক্তি</option>
              <option value="ইতিহাস">ইতিহাস</option>
              <option value="দর্শন">দর্শন</option>
              <option value="আত্মউন্নয়ন">আত্মউন্নয়ন</option>
              <option value="জীবনী">জীবনী</option>
              <option value="ইসলামি বই">ইসলামি বই</option>
              <option value="ব্যবসা ও ক্যারিয়ার">ব্যবসা ও ক্যারিয়ার</option>
            </select>
          </div>

          <div>
            <label htmlFor="req-priority" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              অনুরোধের অগ্রাধিকার
            </label>
            <select
              id="req-priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-[#303030] rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            >
              <option value="সাধারণ">সাধারণ</option>
              <option value="উচ্চ (পড়াশোনার প্রয়োজন)">উচ্চ (পড়াশোনার প্রয়োজন)</option>
              <option value="জরুরি (পরীক্ষা বা অ্যাসাইনমেন্ট)">জরুরি (পরীক্ষা বা অ্যাসাইনমেন্ট)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="req-reason" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            বইটি আপনার কেন প্রয়োজন? <span className="text-red-500">*</span>
          </label>
          <textarea
            id="req-reason"
            name="reason"
            rows={3}
            value={formData.reason}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 border rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none ${
              errors.reason ? "border-red-400" : "border-slate-200 dark:border-[#303030] focus:border-emerald-500"
            }`}
            placeholder="সংক্ষেপে লিখুন..."
          />
          {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
        </div>

        <div>
          <label htmlFor="req-extra" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            অতিরিক্ত তথ্য <span className="text-slate-400 font-normal">(ঐচ্ছিক)</span>
          </label>
          <input
            id="req-extra"
            name="extra"
            type="text"
            value={formData.extra}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-[#303030] rounded-xl bg-slate-50/70 dark:bg-[#1a1a1a] text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            placeholder="যেমন: প্রকাশনী, অনুবাদক বা সংস্করণ..."
          />
        </div>

        <div className="bg-slate-50 dark:bg-[#1a1a1a] rounded-xl p-4 border border-slate-200 dark:border-[#262626]">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-1.5">
            পরবর্তী ধাপসমূহ
          </h3>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
            <li>• আমরা আপনার অনুরোধ দ্রুত পর্যালোচনা করব</li>
            <li>• অনুমোদন পেলে দাতাদের মাধ্যমে বা ক্রয়ের মাধ্যমে সংগ্রহ করা হবে</li>
            <li>• বইটি গ্রন্থাগারে যুক্ত হলে আপনার নম্বরে জানিয়ে দেওয়া হবে</li>
          </ul>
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
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{isSubmitting ? "পাঠানো হচ্ছে..." : "অনুরোধ পাঠান"}</span>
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
    </div>
  );
}

function IncomingBooks({
  books,
  onPrebook,
}: {
  books: IncomingBook[];
  onPrebook: (book: IncomingBook) => void;
}) {
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-0.5">
            শীঘ্রই গ্রন্থাগারে যুক্ত হচ্ছে
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
            পছন্দের বইটির জন্য অগ্রিম বুকিংয়ের অনুরোধ করতে পারেন।
          </p>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/50 text-sky-700 dark:text-sky-300 text-[11px] font-semibold">
          <Info className="w-3 h-3" />
          <span>নমুনা তালিকা</span>
        </span>
      </div>

      <div className="space-y-3">
        {books.map((book) => (
          <div
            key={book.id}
            className="border border-slate-200 dark:border-[#303030] bg-slate-50/60 dark:bg-[#1a1a1a] rounded-xl p-4 sm:p-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {book.title}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                      book.status === "নিশ্চিত হয়েছে"
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40"
                        : book.status === "পথে রয়েছে"
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40"
                        : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40"
                    }`}
                  >
                    {book.status}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-xs mb-2">
                  লেখক: {book.author}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    প্রত্যাশিত: {book.expectedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    অনুরোধ: {book.requestedBy}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onPrebook(book)}
                style={{ backgroundColor: "#059669", color: "#ffffff" }}
                className="shrink-0 h-9 px-4 rounded-xl text-xs font-bold hover:brightness-110 transition-all shadow-xs cursor-pointer"
              >
                অগ্রিম বুকিং
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 flex items-start gap-3">
        <Plus className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
        <div>
          <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">
            আপনার অনুরোধকৃত বইটি তালিকায় নেই?
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-xs mb-3 leading-relaxed">
            বইটি এখনো পর্যালোচনাধীন থাকতে পারে। যেকোনো প্রশ্নে আমাদের সাথে সরাসরি যোগাযোগ করুন।
          </p>
          <Link
            href="/contact"
            style={{ backgroundColor: "#059669", color: "#ffffff", borderColor: "transparent" }}
            className="inline-flex items-center justify-center h-9 px-4 rounded-lg text-xs font-bold hover:brightness-110 transition-all shadow-xs"
          >
            যোগাযোগ করুন
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RequestBook;
