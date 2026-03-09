"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Library,
  ScanLine,
  Search,
  Sparkles,
  Tag,
  Users,
  Wallet,
} from "lucide-react";
import { initialBooks, initialFines, initialLoans, initialMembers, initialReservations, navGroups } from "@/app/lib/library-data";
import { cn, formatDate, formatMoney, getStatusLabel, getStatusTone, pageMeta } from "@/app/lib/library-utils";
import type { Book, Fine, LibraryPage, Loan, Member, Notice, NoticeTone, Reservation, SettingsState } from "@/app/lib/library-types";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/70 bg-white/75 shadow-[0_14px_40px_-24px_rgba(2,6,23,0.65)] backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}

function Pill({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "blue" | "green" | "yellow" | "red" | "purple" }) {
  const tones = {
    slate: "border-slate-200/80 bg-slate-100/80 text-slate-700",
    blue: "border-sky-200/80 bg-sky-100/80 text-sky-700",
    green: "border-emerald-200/80 bg-emerald-100/80 text-emerald-700",
    yellow: "border-amber-200/80 bg-amber-100/80 text-amber-700",
    red: "border-rose-200/80 bg-rose-100/80 text-rose-700",
    purple: "border-indigo-200/80 bg-indigo-100/80 text-indigo-700",
  };

  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

function SectionHead({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-display text-2xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function statCardTone(key: LibraryPage) {
  if (key === "books") return "from-sky-500/10 to-cyan-500/10 border-sky-200/60";
  if (key === "members") return "from-emerald-500/10 to-teal-500/10 border-emerald-200/60";
  if (key === "loans") return "from-amber-500/10 to-orange-500/10 border-amber-200/60";
  return "from-rose-500/10 to-pink-500/10 border-rose-200/60";
}

function DashboardView({ books, members, loans, fines, onNavigate }: { books: Book[]; members: Member[]; loans: Loan[]; fines: Fine[]; onNavigate: (page: LibraryPage) => void }) {
  const activeLoans = loans.filter((loan) => !loan.returned).length;
  const unpaid = fines.filter((fine) => fine.status === "unpaid").reduce((sum, fine) => sum + fine.amount, 0);

  const cards = [
    { key: "books", label: "หนังสือ", value: books.length, icon: BookOpen },
    { key: "members", label: "สมาชิก", value: members.length, icon: Users },
    { key: "loans", label: "กำลังยืม", value: activeLoans, icon: Clock3 },
    { key: "fines", label: "ค่าปรับค้าง", value: `฿${formatMoney(unpaid)}`, icon: Wallet },
  ] as const;

  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="แดชบอร์ด" subtitle="ภาพรวมข้อมูลสำคัญของระบบห้องสมุด" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.key}
              onClick={() => onNavigate(card.key as LibraryPage)}
              className={cn(
                "group rounded-2xl border bg-gradient-to-br p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-lg",
                statCardTone(card.key as LibraryPage)
              )}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">{card.label}</div>
                <Icon className="h-4 w-4 text-slate-500 transition group-hover:scale-110" />
              </div>
              <div className="mt-2 font-display text-3xl font-semibold text-slate-900">{card.value}</div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

function BooksView({ books, members, search, setSearch, activeCategory, setActiveCategory, selectedBookId, setSelectedBookId, selectedMemberId, setSelectedMemberId, onBorrow, onReserve }: {
  books: Book[];
  members: Member[];
  search: string;
  setSearch: (value: string) => void;
  activeCategory: string;
  setActiveCategory: (value: string) => void;
  selectedBookId: string;
  setSelectedBookId: (id: string) => void;
  selectedMemberId: string;
  setSelectedMemberId: (id: string) => void;
  onBorrow: (bookId: string, memberId: string) => void;
  onReserve: (bookId: string, memberId: string) => void;
}) {
  const categories = useMemo(() => ["ทั้งหมด", ...new Set(books.map((book) => book.category))], [books]);
  const filtered = books.filter((book) => {
    const byCategory = activeCategory === "ทั้งหมด" || book.category === activeCategory;
    const q = search.toLowerCase();
    const bySearch = [book.title, book.author, book.id, book.isbn].some((value) => value.toLowerCase().includes(q));
    return byCategory && bySearch;
  });

  const selected = books.find((book) => book.id === selectedBookId) ?? books[0];
  if (!selected) return null;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.08fr_0.92fr]">
      <Card className="p-5 md:p-6">
        <SectionHead title="หนังสือ" subtitle="ค้นหา กรอง และจัดการการยืม/จองในหน้าเดียว" />
        <div className="mb-4 flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-3 py-2 shadow-inner shadow-slate-100">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาชื่อหนังสือ ผู้เขียน หรือ ISBN"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-sm font-medium transition",
                activeCategory === category
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300 hover:bg-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {filtered.map((book) => (
            <button
              key={book.id}
              onClick={() => setSelectedBookId(book.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition",
                selectedBookId === book.id
                  ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                  : "border-slate-200/90 bg-white/90 hover:border-slate-300"
              )}
            >
              <Image src={book.cover} alt={book.title} width={48} height={64} className="h-16 w-12 rounded-lg object-cover" sizes="48px" />
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">{book.title}</div>
                <div className={cn("text-sm", selectedBookId === book.id ? "text-white/70" : "text-slate-500")}>{book.author}</div>
              </div>
              <Pill tone={getStatusTone(book.status)}>{getStatusLabel(book.status)}</Pill>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-5 md:p-6">
        <SectionHead title="รายละเอียดหนังสือ" subtitle="ดูข้อมูลและทำรายการได้ทันที" />
        <Image src={selected.cover} alt={selected.title} width={600} height={320} className="h-56 w-full rounded-2xl object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
        <div className="mt-4 flex items-center justify-between gap-2">
          <div>
            <div className="font-display text-xl font-semibold text-slate-900">{selected.title}</div>
            <div className="text-sm text-slate-500">{selected.author}</div>
          </div>
          <Pill tone={getStatusTone(selected.status)}>{getStatusLabel(selected.status)}</Pill>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">{selected.summary}</p>
        <select
          value={selectedMemberId}
          onChange={(e) => setSelectedMemberId(e.target.value)}
          className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-slate-400"
        >
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => onBorrow(selected.id, selectedMemberId)} className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            ยืม
          </button>
          <button
            onClick={() => onReserve(selected.id, selectedMemberId)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            จอง
          </button>
        </div>
      </Card>
    </div>
  );
}

function MembersView({ members, selectedMemberId, setSelectedMemberId }: { members: Member[]; selectedMemberId: string; setSelectedMemberId: (id: string) => void }) {
  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="สมาชิก" subtitle="รายชื่อสมาชิกทั้งหมด" />
      <div className="space-y-2">
        {members.map((member) => (
          <button
            key={member.id}
            onClick={() => setSelectedMemberId(member.id)}
            className={cn(
              "flex w-full items-center justify-between rounded-2xl border p-3 text-left transition",
              selectedMemberId === member.id ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white/90 hover:border-slate-300"
            )}
          >
            <div>
              <div className="font-semibold">{member.name}</div>
              <div className={cn("text-sm", selectedMemberId === member.id ? "text-white/70" : "text-slate-500")}>{member.email}</div>
            </div>
            <Pill tone={getStatusTone(member.status)}>{getStatusLabel(member.status)}</Pill>
          </button>
        ))}
      </div>
    </Card>
  );
}

function LoansView({ loans, books, members, onReturn, showReturned }: { loans: Loan[]; books: Book[]; members: Member[]; onReturn: (id: string) => void; showReturned: boolean }) {
  const list = loans.filter((loan) => (showReturned ? loan.returned : !loan.returned));
  return (
    <Card className="p-5 md:p-6">
      <SectionHead title={showReturned ? "คืนแล้ว" : "กำลังยืม"} subtitle={showReturned ? "รายการที่คืนแล้ว" : "รายการที่กำลังยืม"} />
      <div className="space-y-2">
        {list.map((loan) => {
          const book = books.find((item) => item.id === loan.bookId);
          const member = members.find((item) => item.id === loan.memberId);
          return (
            <div key={loan.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">{book?.title ?? loan.bookId}</div>
                  <div className="text-sm text-slate-500">{member?.name ?? loan.memberId}</div>
                </div>
                <Pill tone={loan.returned ? "green" : "yellow"}>{loan.returned ? getStatusLabel("returned") : getStatusLabel("borrowed")}</Pill>
              </div>
              <div className="mt-2 text-xs text-slate-500">ครบกำหนด {formatDate(loan.dueAt)}</div>
              {!loan.returned && (
                <button onClick={() => onReturn(loan.id)} className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                  บันทึกคืน
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function ReservationsView({ reservations, books, members, onMarkReady }: { reservations: Reservation[]; books: Book[]; members: Member[]; onMarkReady: (id: string) => void }) {
  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="การจอง" subtitle="คิวจองและสถานะพร้อมรับ" />
      <div className="space-y-2">
        {reservations.map((reservation) => {
          const book = books.find((item) => item.id === reservation.bookId);
          const member = members.find((item) => item.id === reservation.memberId);
          return (
            <div key={reservation.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">{book?.title ?? reservation.bookId}</div>
                  <div className="text-sm text-slate-500">{member?.name ?? reservation.memberId}</div>
                </div>
                <Pill tone={getStatusTone(reservation.status)}>{getStatusLabel(reservation.status)}</Pill>
              </div>
              <div className="mt-2 text-xs text-slate-500">{formatDate(reservation.reservedAt)}</div>
              {reservation.status === "waiting" && (
                <button onClick={() => onMarkReady(reservation.id)} className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                  พร้อมรับ
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function FinesView({ fines, members, onPayFine }: { fines: Fine[]; members: Member[]; onPayFine: (id: string) => void }) {
  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="ค่าปรับ" subtitle="ติดตามค่าปรับและสถานะการชำระ" />
      <div className="space-y-2">
        {fines.map((fine) => {
          const member = members.find((item) => item.id === fine.memberId);
          return (
            <div key={fine.id} className="rounded-2xl border border-slate-200 bg-white/90 p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900">{member?.name ?? fine.memberId}</div>
                  <div className="text-sm text-slate-500">{fine.reason}</div>
                </div>
                <Pill tone={getStatusTone(fine.status)}>{getStatusLabel(fine.status)}</Pill>
              </div>
              <div className="mt-2 font-display text-xl font-semibold text-slate-900">฿{formatMoney(fine.amount)}</div>
              {fine.status === "unpaid" && (
                <button onClick={() => onPayFine(fine.id)} className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                  ชำระ
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function ReportsView({ books, loans, fines }: { books: Book[]; loans: Loan[]; fines: Fine[] }) {
  const borrowed = loans.filter((loan) => !loan.returned).length;
  const unpaid = fines.filter((fine) => fine.status === "unpaid").reduce((sum, fine) => sum + fine.amount, 0);

  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="รายงาน" subtitle="สรุปข้อมูลสำหรับวิเคราะห์" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-sky-200/60 bg-gradient-to-br from-sky-100/80 to-sky-50 p-4"><div className="text-sm text-sky-700">หนังสือ</div><div className="font-display text-3xl font-semibold text-slate-900">{books.length}</div></div>
        <div className="rounded-2xl border border-amber-200/60 bg-gradient-to-br from-amber-100/80 to-amber-50 p-4"><div className="text-sm text-amber-700">กำลังยืม</div><div className="font-display text-3xl font-semibold text-slate-900">{borrowed}</div></div>
        <div className="rounded-2xl border border-rose-200/60 bg-gradient-to-br from-rose-100/80 to-rose-50 p-4"><div className="text-sm text-rose-700">ค้างชำระ</div><div className="font-display text-3xl font-semibold text-slate-900">฿{formatMoney(unpaid)}</div></div>
      </div>
    </Card>
  );
}

function SettingsView({ settingsState, setSettingsState }: { settingsState: SettingsState; setSettingsState: (updater: (prev: SettingsState) => SettingsState) => void }) {
  const rows: Array<{ key: keyof SettingsState; label: string }> = [
    { key: "autoFine", label: "คำนวณค่าปรับอัตโนมัติ" },
    { key: "allowReservation", label: "อนุญาตการจอง" },
    { key: "selfCheckout", label: "ยืมด้วยตนเอง" },
    { key: "emailReminder", label: "แจ้งเตือนทางอีเมล" },
  ];

  return (
    <Card className="p-5 md:p-6">
      <SectionHead title="ตั้งค่า" subtitle="นโยบายการทำงานของระบบ" />
      <div className="space-y-2">
        {rows.map((row) => (
          <button
            key={row.key}
            onClick={() => setSettingsState((prev) => ({ ...prev, [row.key]: !prev[row.key] }))}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-3 text-left transition hover:border-slate-300"
          >
            <span className="font-semibold text-slate-900">{row.label}</span>
            <span className={cn("h-3 w-3 rounded-full", settingsState[row.key] ? "bg-emerald-500" : "bg-slate-300")} />
          </button>
        ))}
      </div>
    </Card>
  );
}

function noticeIcon(tone: NoticeTone) {
  if (tone === "green") return CheckCircle2;
  if (tone === "yellow") return AlertTriangle;
  if (tone === "red") return AlertTriangle;
  if (tone === "purple") return Sparkles;
  return Bell;
}

function noticeToneClass(tone: NoticeTone) {
  if (tone === "green") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (tone === "yellow") return "border-amber-200 bg-amber-50 text-amber-700";
  if (tone === "red") return "border-rose-200 bg-rose-50 text-rose-700";
  if (tone === "purple") return "border-indigo-200 bg-indigo-50 text-indigo-700";
  return "border-sky-200 bg-sky-50 text-sky-700";
}

function formatNoticeTime(iso: string) {
  return new Intl.DateTimeFormat("th-TH", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}

export default function LibraryApp() {
  const [page, setPage] = useState<LibraryPage>("dashboard");
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [fines, setFines] = useState<Fine[]>(initialFines);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");
  const [selectedBookId, setSelectedBookId] = useState("B005");
  const [selectedMemberId, setSelectedMemberId] = useState("M001");
  const [quickScanValue, setQuickScanValue] = useState("B001");
  const [notifications, setNotifications] = useState<Notice[]>([
    { id: 1, text: "พร้อมใช้งาน", tone: "green", createdAt: new Date().toISOString() },
  ]);
  const [settingsState, setSettingsState] = useState<SettingsState>({
    autoFine: true,
    allowReservation: true,
    selfCheckout: false,
    emailReminder: true,
  });

  const waitingCount = reservations.filter((item) => item.status === "waiting").length;
  const meta = pageMeta(page);

  const pushNotice = (text: string, tone: NoticeTone = "blue") => {
    const now = new Date().toISOString();
    const id = Date.now();
    setNotifications((prev) => [{ id, text, tone, createdAt: now }, ...prev].slice(0, 5));
  };

  const onBorrow = (bookId: string, memberId: string) => {
    const book = books.find((item) => item.id === bookId);
    const member = members.find((item) => item.id === memberId);
    if (!book || !member) return;
    if (book.status !== "available") {
      pushNotice(`ไม่สามารถยืม ${book.title} ได้`, "yellow");
      return;
    }
    setBooks((prev) => prev.map((item) => (item.id === bookId ? { ...item, status: "borrowed" } : item)));
    setLoans((prev) => [{ id: `L${String(prev.length + 1).padStart(3, "0")}`, bookId, memberId, borrowedAt: "2026-03-09", dueAt: "2026-03-16", returned: false }, ...prev]);
    setMembers((prev) => prev.map((item) => (item.id === memberId ? { ...item, borrowed: item.borrowed + 1 } : item)));
    pushNotice(`ยืม ${book.title} สำเร็จ`, "green");
    setPage("loans");
  };

  const onReturn = (loanId: string) => {
    const loan = loans.find((item) => item.id === loanId);
    if (!loan || loan.returned) return;
    setLoans((prev) => prev.map((item) => (item.id === loanId ? { ...item, returned: true } : item)));
    setBooks((prev) => prev.map((item) => (item.id === loan.bookId ? { ...item, status: "available" } : item)));
    setMembers((prev) => prev.map((item) => (item.id === loan.memberId ? { ...item, borrowed: Math.max(0, item.borrowed - 1) } : item)));
    pushNotice("คืนหนังสือแล้ว", "green");
  };

  const onReserve = (bookId: string, memberId: string) => {
    const book = books.find((item) => item.id === bookId);
    const member = members.find((item) => item.id === memberId);
    if (!book || !member) return;
    setReservations((prev) => [{ id: `R${String(prev.length + 1).padStart(3, "0")}`, bookId, memberId, reservedAt: "2026-03-09", status: "waiting" }, ...prev]);
    setBooks((prev) => prev.map((item) => (item.id === bookId ? { ...item, status: "reserved" } : item)));
    pushNotice(`จอง ${book.title} แล้ว`, "purple");
    setPage("reservations");
  };

  const onMarkReady = (reservationId: string) => {
    setReservations((prev) => prev.map((item) => (item.id === reservationId ? { ...item, status: "ready" } : item)));
    pushNotice("รายการจองพร้อมรับแล้ว", "blue");
  };

  const onPayFine = (fineId: string) => {
    setFines((prev) => prev.map((item) => (item.id === fineId ? { ...item, status: "paid" } : item)));
    pushNotice("ชำระค่าปรับเรียบร้อย", "green");
  };

  const handleQuickScan = () => {
    const found = books.find((book) => book.id === quickScanValue || book.isbn === quickScanValue);
    if (!found) {
      pushNotice("ไม่พบหนังสือ", "red");
      return;
    }
    setSelectedBookId(found.id);
    setActiveCategory("ทั้งหมด");
    setPage("books");
    pushNotice(`พบ ${found.title}`, "blue");
  };

  return (
    <div className="relative min-h-screen text-slate-900">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />
      </div>

      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-slate-800/70 bg-slate-950/95 text-white lg:flex lg:flex-col">
          <div className="border-b border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-lg shadow-cyan-500/30">
                <Library className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-semibold">ระบบห้องสมุด</div>
                <div className="text-xs text-slate-400">ต้นแบบการใช้งาน</div>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {navGroups.map((group) => (
              <div key={group.title} className="mb-4">
                <div className="mb-1 px-2 text-xs uppercase tracking-[0.16em] text-slate-500">{group.title}</div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = page === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => setPage(item.key)}
                      className={cn(
                        "mb-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition",
                        active ? "bg-white text-slate-950 shadow" : "text-slate-300 hover:bg-white/10"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="font-medium">{item.label}</span>
                      <ChevronRight className={cn("ml-auto h-4 w-4", active ? "opacity-100" : "opacity-30")} />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-white/70 bg-white/70 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-3 px-4 py-3 md:px-6">
              <div>
                <div className="text-xs uppercase tracking-[0.16em] text-slate-400">{meta.group}</div>
                <div className="font-display text-xl font-semibold text-slate-900">{meta.label}</div>
              </div>
              <div className="ml-auto flex min-w-[250px] flex-1 items-center gap-2 rounded-2xl border border-white bg-white/80 px-3 py-2 shadow-inner shadow-slate-100 md:max-w-xl">
                <ScanLine className="h-4 w-4 text-slate-400" />
                <input value={quickScanValue} onChange={(e) => setQuickScanValue(e.target.value)} className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="รหัสหนังสือ หรือ ISBN" />
                <button onClick={handleQuickScan} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                  สแกน
                </button>
              </div>
              <button onClick={() => setPage("reservations")} className="relative rounded-xl border border-white bg-white/80 p-2 shadow-sm">
                <Bell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-rose-500 px-1 text-center text-[10px] font-semibold text-white">{waitingCount}</span>
              </button>
            </div>
          </header>

          <main className="p-4 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                {page === "dashboard" && <DashboardView books={books} members={members} loans={loans} fines={fines} onNavigate={setPage} />}
                {page === "books" && (
                  <BooksView
                    books={books}
                    members={members}
                    search={search}
                    setSearch={setSearch}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    selectedBookId={selectedBookId}
                    setSelectedBookId={setSelectedBookId}
                    selectedMemberId={selectedMemberId}
                    setSelectedMemberId={setSelectedMemberId}
                    onBorrow={onBorrow}
                    onReserve={onReserve}
                  />
                )}
                {page === "categories" && (
                  <Card className="p-5 md:p-6">
                    <SectionHead title="หมวดหมู่" subtitle="สรุปจำนวนหนังสือแต่ละหมวด" />
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      {Object.entries(books.reduce<Record<string, number>>((acc, book) => ({ ...acc, [book.category]: (acc[book.category] ?? 0) + 1 }), {})).map(([category, total]) => (
                        <button key={category} onClick={() => { setActiveCategory(category); setPage("books"); }} className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-left transition hover:border-slate-300">
                          <div className="flex items-center gap-2 font-semibold text-slate-900"><Tag className="h-4 w-4" />{category}</div>
                          <div className="mt-1 text-sm text-slate-500">{total} เล่ม</div>
                        </button>
                      ))}
                    </div>
                  </Card>
                )}
                {page === "members" && <MembersView members={members} selectedMemberId={selectedMemberId} setSelectedMemberId={setSelectedMemberId} />}
                {page === "loans" && <LoansView loans={loans} books={books} members={members} onReturn={onReturn} showReturned={false} />}
                {page === "returns" && <LoansView loans={loans} books={books} members={members} onReturn={onReturn} showReturned />}
                {page === "reservations" && <ReservationsView reservations={reservations} books={books} members={members} onMarkReady={onMarkReady} />}
                {page === "fines" && <FinesView fines={fines} members={members} onPayFine={onPayFine} />}
                {page === "reports" && <ReportsView books={books} loans={loans} fines={fines} />}
                {page === "settings" && <SettingsView settingsState={settingsState} setSettingsState={setSettingsState} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-4 right-4 z-50 w-80 space-y-2">
        <AnimatePresence>
          {notifications.map((note) => {
            const Icon = noticeIcon(note.tone);
            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                className="pointer-events-auto overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-2xl backdrop-blur"
              >
                <div className="flex items-start gap-3 p-3">
                  <div className={cn("mt-0.5 rounded-xl border p-1.5", noticeToneClass(note.tone))}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-2 text-sm font-semibold text-slate-800">{note.text}</div>
                    <div className="mt-1 text-xs text-slate-500">แจ้งเตือนเวลา {formatNoticeTime(note.createdAt)}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
