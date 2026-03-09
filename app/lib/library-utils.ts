import { navGroups } from "./library-data";
import type { BookStatus, FineStatus, MemberStatus, PageMeta, ReservationStatus } from "./library-types";

type SystemStatus = BookStatus | MemberStatus | ReservationStatus | FineStatus | "returned";

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("th-TH").format(value);
}

export function getStatusTone(status: SystemStatus) {
  if (status === "available" || status === "active" || status === "ready" || status === "paid" || status === "returned") return "green";
  if (status === "borrowed") return "yellow";
  if (status === "reserved" || status === "waiting") return "purple";
  if (status === "unpaid" || status === "suspended") return "red";
  return "slate";
}

export function getStatusLabel(status: SystemStatus): string {
  if (status === "available") return "ว่าง";
  if (status === "borrowed") return "ถูกยืม";
  if (status === "reserved") return "ถูกจอง";
  if (status === "active") return "ปกติ";
  if (status === "suspended") return "ระงับ";
  if (status === "waiting") return "รอดำเนินการ";
  if (status === "ready") return "พร้อมรับ";
  if (status === "unpaid") return "ยังไม่ชำระ";
  if (status === "paid") return "ชำระแล้ว";
  return "คืนแล้ว";
}

export function pageMeta(page: string): PageMeta {
  const allItems = navGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })));
  return allItems.find((item) => item.key === page) || { label: page, group: "ห้องสมุด" };
}
