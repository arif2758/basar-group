import type { Types } from "mongoose";
import type { IOrder } from "@/types/order";
import { buildInvoiceText, buildBookBorrowInvoiceText } from "@/lib/invoice-formatter";

type OrderForDiscord = Omit<IOrder, "_id"> & { _id: Types.ObjectId };

export async function sendDiscordOrder(
  orderData: OrderForDiscord,
  customerName?: string
) {
  const webhookUrl = process.env.DISCORD_ORDER_WEBHOOK?.trim();
  if (!webhookUrl) return;

  try {
    const invoiceText = buildInvoiceText(orderData, { customerName });

    const content =
      `🛒 **নতুন অর্ডার এসেছে (BASAR Super Shop)!**\n` +
      `\`\`\`\n${invoiceText}\n\`\`\``;

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
  } catch (error) {
    console.error("Discord Order Webhook Error:", error);
  }
}

export async function sendDiscordBookBorrow(borrowData: any) {
  const webhookUrl = process.env.DISCORD_BOOK_REQUEST_WEBHOOK?.trim();
  if (!webhookUrl) return;

  try {
    const invoiceText = buildBookBorrowInvoiceText(borrowData);

    const content =
      `📚 **নতুন বই ধার নেওয়ার আবেদন (BASAR Granthagar)!**\n` +
      `\`\`\`\n${invoiceText}\n\`\`\``;

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
  } catch (error) {
    console.error("Discord Book Borrow Webhook Error:", error);
  }
}

export async function sendDiscordError(context: string, errorObj?: unknown) {
  const webhookUrl = process.env.DISCORD_ERROR_WEBHOOK;
  if (!webhookUrl || process.env.NODE_ENV !== "production") return;

  try {
    let errorDetails = "";
    if (errorObj instanceof Error) {
      errorDetails = `\n\`\`\`\n${errorObj.name}: ${errorObj.message}\n${errorObj.stack?.split("\n").slice(0, 5).join("\n")}\n\`\`\``;
    } else if (typeof errorObj === "string") {
      errorDetails = `\n\`\`\`${errorObj.slice(0, 1500)}\`\`\``;
    } else if (errorObj) {
      errorDetails = `\n\`\`\`${JSON.stringify(errorObj, null, 2).slice(0, 1500)}\`\`\``;
    }

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `🔥 **Error in BASAR Group Production**`,
        embeds: [
          {
            title: context,
            description: errorDetails || "No error details",
            color: 15158332,
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });
  } catch (error) {
    console.error("Discord Error Webhook Failed:", error);
  }
}

export async function sendDiscordContactMessage(data: {
  name: string;
  email?: string;
  phone: string;
  subject: string;
  message: string;
  source?: string;
}): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_CONTACT_WEBHOOK?.trim();
  if (!webhookUrl) {
    console.error("DISCORD_CONTACT_WEBHOOK is not configured");
    return false;
  }

  try {
    const cleanPhone = data.phone.trim();
    const fields: Array<{ name: string; value: string; inline: boolean }> = [
      { name: "নাম", value: data.name.trim().slice(0, 256), inline: true },
      { name: "মোবাইল / WhatsApp", value: cleanPhone.slice(0, 64), inline: true },
      { name: "বিষয়", value: data.subject.trim().slice(0, 256), inline: true },
    ];

    if (data.email?.trim()) {
      fields.push({
        name: "ইমেইল",
        value: data.email.trim().slice(0, 256),
        inline: true,
      });
    }

    if (data.source?.trim()) {
      fields.push({
        name: "মাধ্যম",
        value: data.source.trim().slice(0, 128),
        inline: true,
      });
    }

    fields.push({
      name: "বার্তা",
      value: data.message.trim().slice(0, 1024),
      inline: false,
    });

    const embeds = [
      {
        title: `📩 নতুন যোগাযোগ বার্তা — ${data.subject.trim().slice(0, 200)}`,
        color: 0x10b981,
        fields,
        footer: { text: "BASAR Group Contact" },
        timestamp: new Date().toISOString(),
      },
    ];

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `📬 **নতুন বার্তা এসেছে!**`,
        embeds,
      }),
    });

    if (!res.ok) {
      console.error("Discord Contact Webhook HTTP Error:", res.status, res.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Discord Contact Webhook Error:", error);
    return false;
  }
}
