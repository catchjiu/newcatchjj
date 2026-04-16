import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string, locale = "en-US") {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const BELT_COLORS = [
  { value: "white", label: "White", labelZh: "白帶" },
  { value: "blue", label: "Blue", labelZh: "藍帶" },
  { value: "purple", label: "Purple", labelZh: "紫帶" },
  { value: "brown", label: "Brown", labelZh: "棕帶" },
  { value: "black", label: "Black", labelZh: "黑帶" },
];

export const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const DAYS_OF_WEEK_ZH = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];

export function getDashboardUrl(role: string) {
  switch (role) {
    case "admin":
    case "editor":
      return "/admin";
    case "coach":
      return "/coach";
    case "parent":
      return "/parents-dashboard";
    default:
      return "/dashboard";
  }
}
