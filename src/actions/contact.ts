"use server";

import { sendDiscordContactMessage } from "@/lib/discord";

export async function submitContactForm(formData: FormData) {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const source = String(formData.get("source") ?? "").trim();

    if (!name || !phone || !subject || !message) {
      return {
        success: false,
        error: "অনুগ্রহ করে নাম, মোবাইল নম্বর, বিষয় এবং বার্তা পূরণ করুন।",
      };
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 14) {
      return {
        success: false,
        error: "সঠিক মোবাইল নম্বর দিন (যেমন: 01XXXXXXXXX)।",
      };
    }

    const sent = await sendDiscordContactMessage({
      name,
      phone,
      email: email || undefined,
      subject,
      message,
      source: source || undefined,
    });

    if (!sent) {
      return {
        success: false,
        error:
          "এই মুহূর্তে বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন অথবা WhatsApp/কল করুন।",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("Contact Form Submission Error:", error);
    return {
      success: false,
      error: "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    };
  }
}
