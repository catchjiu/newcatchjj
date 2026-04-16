import type { Role } from "@prisma/client";

export type Lang = "en" | "zh";

export interface NavItem {
  label: string;
  labelZh: string;
  href: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  language: string;
  image?: string | null;
}

declare module "next-auth" {
  interface Session {
    user: SessionUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: Role;
    language: string;
  }
}
