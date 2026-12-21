import {
  GraduationCap,
  Presentation,
  School,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type MainTabId = "admin" | "teacher" | "parent" | "student";
export interface Module {
  id: string;
  images: string[];
  chapter?: string;
}
export interface MainTab {
  id: MainTabId;
  Icon: LucideIcon;
  modules: Module[];
}

// A chapter links a real screen to the matching interactive example, when available.
export const mainTabs: MainTab[] = [
  {
    id: "admin",
    Icon: School,
    modules: [
      { id: "dashboard", images: ["/admin/admin-1.jpg"], chapter: "tableau" },
      { id: "schedule", images: ["/admin/admin-2.jpg"], chapter: "aps" },
      { id: "fees", images: ["/admin/admin-3.jpg"] },
      { id: "invoice", images: ["/admin/admin-4.jpg"], chapter: "facturation" },
      {
        id: "evaluation",
        images: ["/admin/admin-5.jpg"],
        chapter: "bulletins",
      },
      { id: "grades", images: ["/admin/admin-6.jpg"], chapter: "notes" },
      { id: "forms", images: ["/admin/admin-7.jpg"], chapter: "inscriptions" },
      { id: "reports", images: ["/admin/admin-8.jpg"], chapter: "bulletins" },
    ],
  },
  {
    id: "teacher",
    Icon: Presentation,
    modules: [
      { id: "dashboard", images: ["/teacher/1.png"], chapter: "presences" },
      { id: "homework", images: ["/teacher/2.png"], chapter: "devoirs" },
      { id: "conduct", images: ["/teacher/3.png"] },
      {
        id: "exams",
        images: ["/teacher/4.png", "/teacher/5.png", "/teacher/6.png"],
        chapter: "notes",
      },
      { id: "comments", images: ["/teacher/7.png", "/teacher/8.png"] },
    ],
  },
  {
    id: "parent",
    Icon: UsersRound,
    modules: [
      {
        id: "dashboard",
        images: ["/parent/Frame.png", "/parent/Frame-1.png"],
        chapter: "notifications",
      },
      {
        id: "fees",
        images: [
          "/parent/Frame-2.png",
          "/parent/Frame-3.png",
          "/parent/Frame-4.png",
        ],
        chapter: "paiement",
      },
      { id: "conduct", images: ["/parent/Frame-5.png"] },
      {
        id: "attendance",
        images: ["/parent/Frame-6.png"],
        chapter: "notifications",
      },
      {
        id: "exams",
        images: ["/parent/Frame-7.png", "/parent/Frame-8.png"],
        chapter: "notes",
      },
      {
        id: "reports",
        images: ["/parent/Frame-9.png", "/parent/Frame-10.png"],
        chapter: "bulletins",
      },
    ],
  },
  {
    id: "student",
    Icon: GraduationCap,
    modules: [
      {
        id: "dashboard",
        images: ["/student/Frame.png", "/student/Frame-1.png"],
      },
      {
        id: "messages",
        images: [
          "/student/Frame-2.png",
          "/student/Frame-3.png",
          "/student/Frame-4.png",
        ],
      },
      { id: "schedule", images: ["/student/Frame-5.png"], chapter: "planning" },
      {
        id: "homework",
        images: [
          "/student/Frame-6.png",
          "/student/Frame-7.png",
          "/student/Frame-8.png",
        ],
        chapter: "devoirs",
      },
    ],
  },
];
