import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

export interface InquiryRow {
  guest_name: string;
  phone: string;
  check_in: string;
  check_out: string;
  total_nights: number;
  total_guests: number;
  room_multiplier: number;
  items: NonNullable<Json>;
  grand_total_inr: number;
  message: string;
}

/** Saves to the database; falls back to this browser's storage. Never throws. */
export async function saveInquiry(row: InquiryRow): Promise<"cloud" | "local"> {
  try {
    const { error } = await supabase.from("booking_inquiries").insert(row);
    if (!error) return "cloud";
  } catch {
    /* fall through */
  }
  try {
    const key = "seashore_booking_inquiries";
    const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
    localStorage.setItem(
      key,
      JSON.stringify([...prev, { ...row, created_at: new Date().toISOString() }]),
    );
  } catch {
    /* ignore */
  }
  return "local";
}
