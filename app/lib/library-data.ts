import {
  ArrowLeftRight,
  BarChart3,
  BookOpen,
  Bookmark,
  History,
  LayoutDashboard,
  Settings,
  Tag,
  Users,
  Wallet,
} from "lucide-react";
import type { Book, Fine, Loan, Member, NavGroup, Reservation } from "./library-types";

export const initialBooks: Book[] = [
  {
    id: "B001",
    title: "Atomic Habits",
    author: "James Clear",
    category: "พัฒนาตนเอง",
    isbn: "9780735211292",
    status: "available",
    shelf: "A-01",
    rating: 4.8,
    borrowedCount: 82,
    summary: "หนังสือพัฒนานิสัยด้วยการเปลี่ยนแปลงเล็ก ๆ ที่ทำได้จริงทุกวัน",
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B002",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    category: "เทคโนโลยี",
    isbn: "9780135957059",
    status: "borrowed",
    shelf: "T-02",
    rating: 4.9,
    borrowedCount: 57,
    summary: "แนวคิดการเขียนโปรแกรมอย่างเป็นระบบที่ใช้ได้จริงในงานพัฒนา",
    cover:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B003",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "ประวัติศาสตร์",
    isbn: "9780062316110",
    status: "reserved",
    shelf: "H-04",
    rating: 4.7,
    borrowedCount: 64,
    summary: "ประวัติย่อของมนุษยชาติ ตั้งแต่อดีตจนถึงโลกสมัยใหม่",
    cover:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B004",
    title: "Deep Work",
    author: "Cal Newport",
    category: "ประสิทธิภาพการทำงาน",
    isbn: "9781455586691",
    status: "available",
    shelf: "P-03",
    rating: 4.6,
    borrowedCount: 38,
    summary: "ฝึกทำงานเชิงลึกเพื่อสร้างผลงานคุณภาพสูงในยุคที่ถูกรบกวนง่าย",
    cover:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B005",
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "เทคโนโลยี",
    isbn: "9780132350884",
    status: "available",
    shelf: "T-05",
    rating: 4.9,
    borrowedCount: 91,
    summary: "หลักการเขียนโค้ดให้อ่านง่าย ดูแลง่าย และปลอดภัยต่อการขยายระบบ",
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B006",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "นวนิยาย",
    isbn: "9780525559474",
    status: "available",
    shelf: "N-02",
    rating: 4.5,
    borrowedCount: 29,
    summary: "นวนิยายอบอุ่นที่พาผู้อ่านสำรวจชีวิตในความเป็นไปได้หลายเส้นทาง",
    cover:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B007",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "ธุรกิจ",
    isbn: "9780857197689",
    status: "available",
    shelf: "B-02",
    rating: 4.7,
    borrowedCount: 43,
    summary: "มุมมองเรื่องเงิน พฤติกรรม และการตัดสินใจทางการเงินที่เข้าใจง่าย",
    cover:
      "https://images.unsplash.com/photo-1511108690759-009324a90311?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "B008",
    title: "Designing Interfaces",
    author: "Jennifer Tidwell",
    category: "ออกแบบ",
    isbn: "9781492051961",
    status: "borrowed",
    shelf: "D-06",
    rating: 4.6,
    borrowedCount: 26,
    summary: "รวมแพตเทิร์นการออกแบบ UI/UX ที่ใช้งานได้จริงในผลิตภัณฑ์ดิจิทัล",
    cover:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1200&auto=format&fit=crop",
  },
];

export const initialMembers: Member[] = [
  {
    id: "M001",
    name: "Napat R.",
    email: "napat@library.demo",
    phone: "089-123-4567",
    tier: "นักเรียน",
    status: "active",
    borrowed: 2,
    avatar: "NR",
  },
  {
    id: "M002",
    name: "Pimchanok S.",
    email: "pim@library.demo",
    phone: "082-555-1000",
    tier: "อาจารย์",
    status: "active",
    borrowed: 1,
    avatar: "PS",
  },
  {
    id: "M003",
    name: "Krit T.",
    email: "krit@library.demo",
    phone: "095-121-9999",
    tier: "ทั่วไป",
    status: "suspended",
    borrowed: 0,
    avatar: "KT",
  },
  {
    id: "M004",
    name: "Lalita P.",
    email: "lalita@library.demo",
    phone: "088-400-1212",
    tier: "พรีเมียม",
    status: "active",
    borrowed: 3,
    avatar: "LP",
  },
  {
    id: "M005",
    name: "Thanawat J.",
    email: "thanawat@library.demo",
    phone: "087-111-5555",
    tier: "ทั่วไป",
    status: "active",
    borrowed: 1,
    avatar: "TJ",
  },
];

export const initialLoans: Loan[] = [
  {
    id: "L001",
    bookId: "B002",
    memberId: "M001",
    borrowedAt: "2026-03-01",
    dueAt: "2026-03-10",
    returned: false,
  },
  {
    id: "L002",
    bookId: "B003",
    memberId: "M004",
    borrowedAt: "2026-02-25",
    dueAt: "2026-03-05",
    returned: false,
  },
  {
    id: "L003",
    bookId: "B001",
    memberId: "M002",
    borrowedAt: "2026-02-10",
    dueAt: "2026-02-20",
    returned: true,
  },
  {
    id: "L004",
    bookId: "B008",
    memberId: "M005",
    borrowedAt: "2026-03-02",
    dueAt: "2026-03-12",
    returned: false,
  },
];

export const initialReservations: Reservation[] = [
  {
    id: "R001",
    bookId: "B003",
    memberId: "M002",
    reservedAt: "2026-03-04",
    status: "waiting",
  },
  {
    id: "R002",
    bookId: "B005",
    memberId: "M001",
    reservedAt: "2026-03-06",
    status: "ready",
  },
  {
    id: "R003",
    bookId: "B004",
    memberId: "M005",
    reservedAt: "2026-03-08",
    status: "waiting",
  },
];

export const initialFines: Fine[] = [
  {
    id: "F001",
    memberId: "M004",
    reason: "คืนหนังสือเกินกำหนด 4 วัน",
    amount: 120,
    status: "unpaid",
    createdAt: "2026-03-05",
  },
  {
    id: "F002",
    memberId: "M003",
    reason: "หนังสือชำรุด",
    amount: 250,
    status: "unpaid",
    createdAt: "2026-03-02",
  },
  {
    id: "F003",
    memberId: "M002",
    reason: "คืนล่าช้า",
    amount: 40,
    status: "paid",
    createdAt: "2026-02-18",
  },
];

export const navGroups: NavGroup[] = [
  {
    title: "ภาพรวม",
    items: [{ key: "dashboard", label: "แดชบอร์ด", icon: LayoutDashboard }],
  },
  {
    title: "คลังหนังสือ",
    items: [
      { key: "books", label: "หนังสือ", icon: BookOpen },
      { key: "categories", label: "หมวดหมู่", icon: Tag },
    ],
  },
  {
    title: "สมาชิก",
    items: [{ key: "members", label: "สมาชิก", icon: Users }],
  },
  {
    title: "งานยืมคืน",
    items: [
      { key: "loans", label: "กำลังยืม", icon: ArrowLeftRight },
      { key: "returns", label: "คืนแล้ว", icon: History },
      { key: "reservations", label: "การจอง", icon: Bookmark },
    ],
  },
  {
    title: "การเงิน",
    items: [{ key: "fines", label: "ค่าปรับ", icon: Wallet }],
  },
  {
    title: "วิเคราะห์",
    items: [{ key: "reports", label: "รายงาน", icon: BarChart3 }],
  },
  {
    title: "ระบบ",
    items: [{ key: "settings", label: "ตั้งค่า", icon: Settings }],
  },
];
