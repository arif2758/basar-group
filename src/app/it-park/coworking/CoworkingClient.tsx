"use client";

import React, { useState } from "react";
import {
  Building2,
  Wifi,
  Zap,
  Coffee,
  ShieldCheck,
  Printer,
  Users,
  CheckCircle2,
  Send,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import { submitContactForm } from "@/actions/contact";

const PRICES = {
  flexi: { day: 300, week: 1500, month: 4500 },
  dedicated: { day: 500, week: 2500, month: 7500 },
  private_room: { day: 1500, week: 8000, month: 24000 },
} as const;

const DESK_LABELS = {
  flexi: "ফ্লেক্সি হট-ডেস্ক",
  dedicated: "ডেডিকেটেড ডেস্ক",
  private_room: "টিম প্রাইভেট রুম",
} as const;

const DURATION_LABELS = {
  day: "দৈনিক (Day Pass)",
  week: "সাপ্তাহিক (Weekly)",
  month: "মাসিক (Monthly)",
} as const;

export default function CoworkingClient() {
  const [deskType, setDeskType] = useState<"flexi" | "dedicated" | "private_room">("flexi");
  const [duration, setDuration] = useState<"day" | "week" | "month">("month");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [profession, setProfession] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState(false);

  const currentPrice = PRICES[deskType][duration];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error("অনুগ্রহ করে আপনার নাম ও মোবাইল নম্বর দিন!");
      return;
    }

    if (submitting) return;
    setSubmitting(true);

    const fd = new FormData();
    fd.set("name", name.trim());
    fd.set("phone", phone.trim());
    fd.set("subject", `কো-ওয়ার্কিং বুকিং: ${DESK_LABELS[deskType]}`);
    fd.set(
      "message",
      `প্যাকেজ: ${DESK_LABELS[deskType]}\nসময়কাল: ${DURATION_LABELS[duration]}\nআনুমানিক চার্জ: ৳ ${currentPrice.toLocaleString("bn-BD")}\nপেশা/কাজের ধরন: ${profession.trim() || "উল্লেখ করা হয়নি"}`
    );
    fd.set("source", "/it-park/coworking");

    const result = await submitContactForm(fd);
    setSubmitting(false);

    if (!result.success) {
      toast.error(result.error || "বার্তা পাঠানো যায়নি। অনুগ্রহ করে WhatsApp-এ পাঠান।");
      return;
    }

    setBooked(true);
    toast.success("কো-ওয়ার্কিং বুকিং অনুরোধ পাঠানো হয়েছে! শীঘ্রই যোগাযোগ করা হবে।");
  };

  const whatsappUrl = `https://wa.me/8801742413416?text=${encodeURIComponent(
    `কো-ওয়ার্কিং স্পেস বুকিং\nনাম: ${name.trim() || "(নাম লিখুন)"}\nমোবাইল: ${phone.trim() || "(নম্বর লিখুন)"}\nপ্যাকেজ: ${DESK_LABELS[deskType]}\nসময়কাল: ${DURATION_LABELS[duration]}\nআনুমানিক চার্জ: ৳ ${currentPrice.toLocaleString("bn-BD")}`
  )}`;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <Building2 className="w-4 h-4" />
          স্মার্ট কো-ওয়ার্কিং ও ফ্রিল্যান্সার হাব • প্রস্তাবিত প্যাকেজ
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          বাছার আইটি পার্ক কো-ওয়ার্কিং স্পেস
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          হাই-স্পিড অপটিক্যাল ফাইবার ইন্টারনেট, নিরবচ্ছিন্ন বিদ্যুৎ ব্যাকআপ ও নিরিবিলি প্রফেশনাল কাজের পরিবেশ
        </p>
      </div>

      {/* 6 Amenities Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { icon: Wifi, title: "হাই-স্পিড ইন্টারনেট", desc: "অপটিক্যাল ফাইবার" },
          { icon: Zap, title: "নিরবচ্ছিন্ন বিদ্যুৎ", desc: "সোলার ও আইপিএস" },
          { icon: Coffee, title: "চা ও কফি কর্নার", desc: "রিফ্রেশমেন্ট জোন" },
          { icon: Users, title: "মিটিং রুম", desc: "প্রজেক্টর ও ডিসপ্লে" },
          { icon: Printer, title: "প্রিন্টিং সুবিধা", desc: "স্ক্যান ও ফটোকপি" },
          { icon: ShieldCheck, title: "CCTV ও নিরাপত্তা", desc: "নিরাপদ পরিবেশ" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl p-4 text-center space-y-2 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-[#1677ff] flex items-center justify-center mx-auto">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-xs text-slate-900 dark:text-white">{item.title}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Desk Calculator & Booking Hub */}
      <div className="bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left 7 cols: Interactive Package Selector */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              আপনার প্রয়োজন অনুযায়ী প্যাকেজ পছন্দ করুন
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              সিঙ্গেল ফ্রিল্যান্সার বা টিম — সকলের জন্য সাশ্রয়ী পরিকল্পনা
            </p>
          </div>

          {/* Desk Type Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { key: "flexi", title: "ফ্লেক্সি হট-ডেস্ক", desc: "যেকোনো ওপেন সিট ব্যবহার" },
              { key: "dedicated", title: "ডেডিকেটেড ডেস্ক", desc: "স্থায়ী নির্ধারিত ডেস্ক ও লকার" },
              { key: "private_room", title: "টিম প্রাইভেট রুম", desc: "৪–৬ জনের প্রাইভেট ক্যাবিন" },
            ].map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setDeskType(d.key as "flexi" | "dedicated" | "private_room")}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                  deskType === d.key
                    ? "border-[#1677ff] bg-blue-50/70 dark:bg-blue-950/40 shadow-xs"
                    : "border-slate-200 dark:border-[#303030] bg-slate-50 dark:bg-[#141414]"
                }`}
              >
                <p className="font-bold text-sm text-slate-900 dark:text-white">{d.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{d.desc}</p>
              </button>
            ))}
          </div>

          {/* Duration Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              সময়কাল নির্বাচন করুন:
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {[
                { key: "day", label: "দৈনিক (Day Pass)" },
                { key: "week", label: "সাপ্তাহিক (Weekly)" },
                { key: "month", label: "মাসিক (সেরা মূল্য)" },
              ].map((dur) => (
                <button
                  key={dur.key}
                  type="button"
                  onClick={() => setDuration(dur.key as "day" | "week" | "month")}
                  className={`w-full sm:flex-1 shrink-0 h-10 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    duration === dur.key
                      ? "bg-[#1677ff] text-white shadow-xs"
                      : "bg-slate-100 dark:bg-[#141414] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#303030]"
                  }`}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Summary Box */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-[#303030] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs text-slate-500 block">প্রস্তাবিত চার্জ:</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ৳ {currentPrice.toLocaleString("bn-BD")}
              </span>
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> বিদ্যুৎ ও ওয়াইফাই বিল অন্তর্ভুক্ত
            </div>
          </div>
        </div>

        {/* Right 5 cols: Booking Form */}
        <div className="lg:col-span-5 bg-slate-50 dark:bg-[#141414] p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-[#303030] space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            সিট প্রাক-বুকিং ও ভিজিট ফর্ম
          </h3>

          {booked ? (
            <div className="p-5 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-900 text-center space-y-2.5">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">অনুরোধ সফলভাবে পাঠানো হয়েছে!</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                আমাদের টিম <strong>01742-413416</strong> নম্বর থেকে যোগাযোগ করে সময় ও আসন নিশ্চিত করবে।
              </p>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 shrink-0 h-10 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp-এও জানান
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBooked(false);
                    setName("");
                    setPhone("");
                    setProfession("");
                  }}
                  className="w-full sm:w-auto shrink-0 h-10 px-4 rounded-xl text-xs font-semibold bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  নতুন বুকিং
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">আপনার নাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: তানভীর আহমেদ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-[#1677ff]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">মোবাইল নম্বর *</label>
                <input
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-[#1677ff]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">কাজের ধরন / পেশা</label>
                <input
                  type="text"
                  placeholder="যেমন: ফ্রিল্যান্সার / সফটওয়্যার ইঞ্জিনিয়ার"
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-[#1677ff]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:flex-1 shrink-0 h-11 bg-[#1677ff] hover:bg-[#4096ff] disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? "পাঠানো হচ্ছে..." : "বুকিং পাঠান"}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 shrink-0 h-11 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
