type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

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

/** Keeps a copy in this browser only. The enquiry itself goes through WhatsApp. */
export async function saveInquiry(row: InquiryRow): Promise<"cloud" | "local"> {
  try {
    const key = "seashore_booking_inquiries";
    const prev = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
    localStorage.setItem(key, JSON.stringify([...prev, row]));
  } catch {
    /* storage unavailable */
  }
  return "local";
}
