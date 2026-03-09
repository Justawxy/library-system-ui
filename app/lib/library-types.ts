import type { LucideIcon } from "lucide-react";

export type LibraryPage =
  | "dashboard"
  | "books"
  | "categories"
  | "members"
  | "loans"
  | "returns"
  | "reservations"
  | "fines"
  | "reports"
  | "settings";

export type BookStatus = "available" | "borrowed" | "reserved";
export type MemberStatus = "active" | "suspended";
export type ReservationStatus = "waiting" | "ready";
export type FineStatus = "unpaid" | "paid";
export type NoticeTone = "blue" | "green" | "yellow" | "red" | "purple";

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  status: BookStatus;
  shelf: string;
  rating: number;
  borrowedCount: number;
  summary: string;
  cover: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  status: MemberStatus;
  borrowed: number;
  avatar: string;
}

export interface Loan {
  id: string;
  bookId: string;
  memberId: string;
  borrowedAt: string;
  dueAt: string;
  returned: boolean;
}

export interface Reservation {
  id: string;
  bookId: string;
  memberId: string;
  reservedAt: string;
  status: ReservationStatus;
}

export interface Fine {
  id: string;
  memberId: string;
  reason: string;
  amount: number;
  status: FineStatus;
  createdAt: string;
}

export interface NavItem {
  key: LibraryPage;
  label: string;
  icon: LucideIcon;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface PageMeta {
  group: string;
  label: string;
}

export interface Notice {
  id: number;
  text: string;
  tone: NoticeTone;
  createdAt: string;
}

export interface SettingsState {
  autoFine: boolean;
  allowReservation: boolean;
  selfCheckout: boolean;
  emailReminder: boolean;
}

