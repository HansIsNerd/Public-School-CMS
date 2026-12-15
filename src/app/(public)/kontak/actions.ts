"use server";

import { headers } from "next/headers";
import { createContactMessage } from "@/modules/public/data";

type FieldName = "name" | "email" | "phone" | "subject" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
  values?: Partial<Record<FieldName, string>>;
};

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function isLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_HITS) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  return false;
}

const read = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (read(formData, "company")) {
    return { status: "success", message: "Terima kasih, pesan Anda telah kami terima." };
  }

  const values = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    phone: read(formData, "phone"),
    subject: read(formData, "subject"),
    message: read(formData, "message"),
  };

  const errors: Partial<Record<FieldName, string>> = {};
  if (values.name.length < 2 || values.name.length > 100) errors.name = "Nama wajib diisi (2–100 karakter).";
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Masukkan alamat surel yang valid.";
  }
  if (values.phone && !/^[0-9+()\-\s]{6,20}$/.test(values.phone)) errors.phone = "Nomor telepon tidak valid.";
  if (values.subject.length < 3 || values.subject.length > 150) errors.subject = "Subjek wajib diisi (3–150 karakter).";
  if (values.message.length < 10 || values.message.length > 3000) errors.message = "Pesan wajib diisi (10–3000 karakter).";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Periksa kembali isian formulir Anda.", errors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";
  if (isLimited(ip)) {
    return { status: "error", message: "Terlalu banyak pengiriman. Coba lagi beberapa menit lagi.", values };
  }

  try {
    await createContactMessage({ ...values, phone: values.phone || null });
  } catch (error) {
    console.error("[public] gagal menyimpan pesan kontak", error);
    return { status: "error", message: "Pesan belum terkirim. Silakan coba lagi nanti.", values };
  }

  return { status: "success", message: "Terima kasih, pesan Anda telah kami terima dan akan segera kami tindaklanjuti." };
}