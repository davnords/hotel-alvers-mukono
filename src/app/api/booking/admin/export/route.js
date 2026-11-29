// GET /api/booking/admin/export – Excel file (.xlsx) with two tabs:
// "Room bookings" and "Event enquiries". Opens in Excel and Google Sheets.
import { query } from "@/lib/booking/db";
import { getRole } from "@/lib/booking/auth";
import { makeXlsx } from "@/lib/booking/xlsx";

const ts = (v) => (v ? new Date(v).toISOString().slice(0, 16).replace("T", " ") : "");

export async function GET(request) {
  if (!(await getRole(request))) return new Response("Not logged in", { status: 401 });
  const bookings = (await query("SELECT * FROM ba_bookings ORDER BY check_in, created_at")).rows;
  const inquiries = (await query("SELECT * FROM ba_inquiries ORDER BY event_date NULLS LAST, created_at")).rows;

  const buf = makeXlsx([
    {
      name: "Room bookings",
      columns: [
        { header: "Reference", width: 12 }, { header: "Status", width: 13 },
        { header: "Check-in", width: 12, type: "date" }, { header: "Check-out", width: 12, type: "date" },
        { header: "Nights", width: 8, type: "number" }, { header: "Room type", width: 30 },
        { header: "Rooms", width: 7, type: "number" }, { header: "Guests", width: 7, type: "number" },
        { header: "Name", width: 22 }, { header: "Nationality", width: 16 }, { header: "Passport / ID number", width: 20 },
        { header: "E-mail", width: 26 }, { header: "Phone", width: 17 },
        { header: "Total", width: 12, type: "number" }, { header: "Currency", width: 9 },
        { header: "Payment", width: 11 }, { header: "Amount paid", width: 12, type: "number" },
        { header: "Balance due", width: 12, type: "number" }, { header: "Payment method", width: 18 },
        { header: "Mail sent", width: 10 }, { header: "Booked via", width: 11 },
        { header: "Guest message", width: 32 }, { header: "Internal notes", width: 32 },
        { header: "Received", width: 16 },
      ],
      rows: bookings.map((b) => [
        b.ref, b.status, b.check_in, b.check_out, b.nights, b.room_type_name, b.rooms, b.guests,
        b.name, b.nationality, b.id_number, b.email, b.phone, b.total, b.currency, b.payment_status, b.amount_paid,
        Math.max(0, b.total - b.amount_paid), b.payment_method, b.confirmation_sent ? "Yes" : "No", b.source,
        b.message, b.notes, ts(b.created_at),
      ]),
    },
    {
      name: "Event enquiries",
      columns: [
        { header: "Reference", width: 12 }, { header: "Status", width: 11 },
        { header: "Event date", width: 12, type: "date" }, { header: "Type of event", width: 18 },
        { header: "Guests", width: 8, type: "number" }, { header: "Needs rooms", width: 11 },
        { header: "Name", width: 22 }, { header: "Organisation", width: 22 },
        { header: "E-mail", width: 26 }, { header: "Phone", width: 17 },
        { header: "Quote", width: 12, type: "number" }, { header: "Payment", width: 11 },
        { header: "Amount paid", width: 12, type: "number" }, { header: "Payment method", width: 18 },
        { header: "Mail sent", width: 10 }, { header: "Guest message", width: 36 },
        { header: "Internal notes", width: 32 }, { header: "Received", width: 16 },
      ],
      rows: inquiries.map((i) => [
        i.ref, i.status, i.event_date, i.event_type, i.guests, i.needs_rooms ? "Yes" : "No",
        i.name, i.organization, i.email, i.phone, i.quote_total || "", i.payment_status, i.amount_paid,
        i.payment_method, i.confirmation_sent ? "Yes" : "No", i.message, i.notes, ts(i.created_at),
      ]),
    },
  ]);

  const date = new Date().toISOString().slice(0, 10);
  return new Response(buf, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="hotel-alvers-${date}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
