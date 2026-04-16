# CatchJJ — Next.js Migration (version-2)

Modern rewrite of the CatchJJ Brazilian Jiu-Jitsu academy management system.  
**Stack:** Next.js 16 · TypeScript · Tailwind CSS · Prisma v7 (MariaDB adapter) · NextAuth v4

---

## Quick Start

### 1. Configure the database

Copy `.env` and set your MySQL credentials:

```env
DATABASE_URL="mysql://root:root@localhost:3306/catchjj"
DB_HOST="localhost"
DB_PORT="3306"
DB_USER="root"
DB_PASSWORD="root"
DB_NAME="catchjj"

NEXTAUTH_SECRET="generate-a-long-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### 2. Set up the database schema

Make sure your MySQL/MariaDB server is running, then:

```bash
# Push schema to DB (dev/first-time setup)
npx prisma db push

# Or create and run migrations
npx prisma migrate dev --name init
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                   ← Marketing homepage
│   ├── login/page.tsx             ← Login page
│   ├── signup/page.tsx            ← Registration
│   ├── forgot-password/page.tsx   ← Password reset request
│   ├── dashboard/page.tsx         ← Member dashboard
│   ├── schedule/page.tsx          ← Weekly class schedule + booking
│   ├── blog/page.tsx              ← Blog listing
│   ├── blog/[slug]/page.tsx       ← Single blog post
│   ├── admin/page.tsx             ← Admin overview dashboard
│   └── api/
│       ├── auth/[...nextauth]/    ← NextAuth handler
│       ├── auth/signup/           ← Member registration
│       ├── auth/forgot-password/  ← Password reset token
│       ├── bookings/              ← Class booking CRUD
│       ├── schedule/              ← Get active classes
│       ├── members/               ← Admin member list
│       └── trial/                 ← Free trial form submission
├── components/
│   ├── layout/      Header, Footer
│   ├── ui/          Button, Badge, Card, Modal
│   ├── home/        Hero, About, Coaches, Schedule, Pricing, Testimonials, FAQ, Trial
│   ├── dashboard/   DashboardShell, MemberOverviewCards, UpcomingBookings, QuickBooking, Announcements
│   ├── schedule/    WeeklySchedule
│   └── admin/       AdminShell, AdminStatsCards, RecentMembers, RecentTrials
├── lib/
│   ├── prisma.ts    Prisma client (MariaDB adapter)
│   ├── auth.ts      NextAuth options + server-side auth()
│   └── utils.ts     cn(), formatDate(), slugify(), constants
├── types/
│   └── index.ts     Session type extensions
└── middleware.ts    JWT-based route protection
prisma/
└── schema.prisma    Full database schema (all tables from PHP site)
```

---

## User Roles & Routing

| Role | After Login |
|------|-------------|
| `member` / `competitor` | `/dashboard` |
| `parent` | `/parents-dashboard` |
| `coach` | `/coach` |
| `admin` / `editor` | `/admin` |

Middleware enforces these redirects automatically.

---

## Key Features Ported from PHP

| PHP Feature | Next.js Equivalent |
|-------------|-------------------|
| `session_manager.php` | NextAuth JWT sessions |
| `db_config.php` + MySQLi | Prisma ORM (MariaDB adapter) |
| `booking_handler.php` | `/api/bookings` route |
| `free_trial_handler.php` | `/api/trial` route |
| `signup_handler.php` | `/api/auth/signup` route |
| `blog.php` + `blog_post.php` | `/blog` and `/blog/[slug]` pages |
| `admin/admin_dashboard.php` | `/admin` page |
| `dashboard.php` | `/dashboard` page |
| `index.html` (marketing) | `app/page.tsx` (Server Component) |
| `.htaccess` rewrites | Next.js App Router + middleware |

---

## Database Migration

To migrate data from the existing PHP MySQL database, connect to the same MySQL server
and run `prisma db push` to create/update tables.

If you want to keep using the same database without migrating data:

```bash
npx prisma db pull   # introspect existing schema
npx prisma generate  # regenerate client
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Full MySQL connection string |
| `DB_HOST/PORT/USER/PASSWORD/NAME` | Individual DB connection params |
| `NEXTAUTH_SECRET` | Random secret for JWT signing |
| `NEXTAUTH_URL` | Full URL of the app |
| `SMTP_*` | Email server settings (for password reset) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA site key |
| `RECAPTCHA_SECRET_KEY` | reCAPTCHA server secret |

---

## TODO / Remaining Work

- [ ] Coach dashboard (`/coach`) — check-in, logs, reviews
- [ ] Parents dashboard (`/parents-dashboard`) — manage children
- [ ] Admin: Members CRUD (`/admin/members`)
- [ ] Admin: Blog management (`/admin/blog`)
- [ ] Admin: Billing/payments (`/admin/billing`)
- [ ] Admin: Announcements editor
- [ ] Training log page (`/training-log`)
- [ ] Messages/inbox system
- [ ] Google Calendar sync
- [ ] Email sending (PHPMailer → Nodemailer)
- [ ] Password reset (token verification + new password form)
- [ ] Public Champions page
- [ ] Public Events page
- [ ] Profile/settings page
- [ ] Upload profile pictures (S3 or local)
- [ ] Bilingual (EN/ZH) full implementation with next-intl
