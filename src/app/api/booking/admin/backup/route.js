// GET /api/booking/admin/backup – complete backup copy of the booking system as one file:
// bookings, event enquiries, room types & prices, hotel info and uploaded photos.
// Keep the file somewhere safe (it contains guests' contact and passport/ID details).
import { query } from "@/lib/booking/db";
import { getRole } from "@/lib/booking/auth";

export async function GET(request) {
  if (!(await getRole(request))) return new Response("Not logged in", { status: 401 });
  const settings = (await query("SELECT key, value FROM ba_settings WHERE key NOT LIKE 'auth\\_%' ORDER BY key")).rows;
  const rooms = (await query("SELECT * FROM ba_room_types ORDER BY id")).rows;
  const bookings = (await query("SELECT * FROM ba_bookings ORDER BY id")).rows;
  const inquiries = (await query("SELECT * FROM ba_inquiries ORDER BY id")).rows;
  const photos = (await query("SELECT id, url, mime, caption, on_booking, on_events, sort_order, created_at, data FROM ba_photos ORDER BY id")).rows
    .map((p) => ({ ...p, data: p.data ? Buffer.from(p.data).toString("base64") : null }));

  const now = new Date();
  const backup = {
    about: "Hotel Alvers booking system – backup copy",
    created_at: now.toISOString(),
    counts: { bookings: bookings.length, inquiries: inquiries.length, rooms: rooms.length, photos: photos.length },
    settings: Object.fromEntries(settings.map((s) => [s.key, s.value])),
    rooms, bookings, inquiries, photos,
  };
  const stamp = new Date(now.getTime() + 3 * 3600000).toISOString().slice(0, 16).replace("T", "_").replace(":", "");
  return new Response(JSON.stringify(backup, null, 1), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="hotel-alvers-backup-${stamp}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
