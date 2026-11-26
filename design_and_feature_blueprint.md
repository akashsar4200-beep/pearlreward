# HeyPiggy Design & Feature Blueprint (`design_and_feature_blueprint.md`)

Comprehensive UI/UX, layout, typography, animation, interactive component, and frontend/backend architecture documentation observed directly from **HeyPiggy** (`https://www.heypiggy.com/` and `https://www.heypiggy.com/?page=dashboard`), paired with the **Modern Pearl White Luxury Transformation Spec** for our Next.js + Supabase clone (**PearlPulse**).

---

## Part 1: Marketing Landing Page (`https://www.heypiggy.com/`)

### 1.1 Metadata & Responsive Architecture
- **Title**: `HeyPiggy - Earn real cash with paid online surveys.`
- **Language / Locale**: `lang="en"` with 16-locale switcher (`en, de, es, it, fr, pt, tr, jp, zh, kr, pl, sv, nl, da, sl, th`).
- **Layout Architecture**: Bootstrap 5 container grid (`.container` max-width `1170px`, Work section `1250px`), responsive breakpoints at `1600–1800px`, `1440–1600px`, `1200–1449px`, `991–1200px`, `767–991px`, `576–767px`, `320–576px`, plus `<= 768px`, `<= 550px`, `<= 500px`.
- **Total Observed Document Height**: ~`6,319px` across 8 distinct vertical sections.

### 1.2 Section-by-Section Layout Breakdown
1. **Header (`101px` height, `padding-top: 37px`)**:
   - Left: Brand logo mark.
   - Right: Language selector dropdown (`<select name="langcode">` with 16 languages).
2. **Hero Section (`section.hero`, `800px` height, `padding: 55px 0 70px`)**:
   - Soft vertical gradient surface wrapping Header + Hero (`linear-gradient(#F6F6F6 43.71%, transparent 100%)`).
   - **3-Column Desktop Composition**:
     - **Left (`.hero__content`)**: Eyebrow (`"Save money, earn money"`), Hero Display Headline (`"Earn Real Cash with paid Online Surveys"`), Sub-headline (`"Share your opinion and Get Rewarded!"`), and 4-item checkmark list:
       1. Payout from five dollar
       2. Thousands of surveys daily
       3. Less disqualifications
       4. `< 30 min` till payout delivered
     - **Center (`.hero_mid_img`)**: Brand mascot / reward illustration pointing toward the auth card.
     - **Right (`.hero__box`, `width: 418px`, `border-radius: 36px`)**: Elevated white **Unified Auth Card** (`"Log in or Sign Up"`):
       - **State 1 (`#login_email_area`)**: Email input + `"Continue"` primary CTA + collapsible `"Have an Invite Code?"` input (`10% bonus for the first 10 Survey Completes`) + Social OAuth buttons (Google, Apple, Facebook) + embedded Trustpilot summary widget.
       - **State 2 (`#register_area`)**: New user signup with email, password, Terms & Privacy consent checkbox.
       - **State 3 (`#login_password_area`)**: Existing account found → password input, `"Sign up instead"` toggle, and `"Forgot password"` modal trigger.
       - **State 4 (`#login_okay_area`)**: Authenticated redirect confirmation.
   - **Hero Bottom**: Infinite auto-playing **Partner/Reward Brand Carousel** (`.brand__slider`, 8 brand logos, `2 -> 4 -> 5 -> 7` responsive items).
3. **How It Works (`section.work`, `808px` height, `padding: 100px 0 120px`)**:
   - Centered section title & subtitle.
   - 3-step horizontal card flow connected by decorative curved arrows:
     - **Step 1 — Sign Up**: Stylized signup mockup card (email + password preview).
     - **Step 2 — Take Surveys**: Stylized stacked survey cards showing payout, duration, 5-star ratings, and review counts (`1.89 USD / 11 min / 25 Ratings`, `3.29 USD / 12 min / 175 Ratings`, `0.70 USD / 6 min / 40 Ratings`).
     - **Step 3 — Get Paid**: Stylized payout preview (`"Withdraw cash or choose from 155+ rewards starting from 1USD"`, denomination chips `$2.50`, `$5.00`, `$10.00`).
   - Bottom centered CTA button (`"Sign Up Now"`).
4. **Rewards Showcase (`section.price`, `987px` height, `padding: 125px 0 120px`)**:
   - Soft gray-to-transparent gradient background.
   - Centered title (`"Choose from 155+ Rewards"`) + subtitle.
   - 4 Category Pill Tabs (`border-radius: 75px`): `Cash`, `Gift Cards`, `Credit Card`, `Donations`.
   - 3-column horizontal carousel (`.price__slider`) with prev/next arrows showing branded reward cards and payout ranges (`$5 - $50`).
5. **Social Proof / Reviews (`section.user`, `893px` height)**:
   - Centered title (`"Trusted by Our Users!"`), compact Trustpilot bar (`4.8/5` rating), and editorial recommendation badge.
   - 3-column review carousel (`.user__slider`) of 6 user testimonial cards (`.user__box`, `border-radius: 20px`), each with 5 stars, quote, and reviewer name.
6. **Comparison Section (`section.piggi`, `711px` height)**:
   - Centered title (`"Why Choose HeyPiggy"`).
   - 2-card side-by-side comparison (`border-radius: 45px`, subtle gradient surface) with a centered visual emblem:
     - **Our Platform**: Payout from $5; Thousands of surveys daily; Less disqualifications with AI matching; 24/7 user support.
     - **Other Platforms**: Payout from $20; Limited amount of surveys; Lots of disqualifications; Long payout time.
7. **Mobile App Promotion (`section.phone`, `669px` height)**:
   - Split layout: Left smartphone UI mockup + Right copy (`"Available on Android and iOS"`) with Google Play (`500K+ Downloads`, star rating) and App Store (`200K+ Downloads`, star rating) store badges.
8. **FAQ Section (`section.faq`, `1071px` height)**:
   - Light gray-to-transparent gradient background.
   - Centered title (`"Frequently Asked Questions FAQs"`).
   - 7 collapsible accordion items (`border-radius: 12px`) covering earning mechanics, personal data privacy, earning potential (up to $10/survey, ~$200/month), payout competitiveness, PayPal/bank cashouts, $5 minimum threshold, and survey disqualifications.
9. **Footer (`footer.footer`, `280px` height)**:
   - Brand logo, `"Sign Up Now"` CTA, copyright notice, and legal/support modal triggers (`Privacy`, `Terms`, `Contact`, `Imprint`, `Do not sell my personal information`).

### 1.3 Original Landing Page Design Tokens & Animations
- **Typography**: `"Source Sans 3"` (`200..900`) — Hero Display `64px / 900 / 61px`, Section Title `45px / 900 / 45px`, Eyebrow `24px / 700 / 34px`, FAQ `22px / 700 / 24px`, CTA/Tabs `20px / 800-900`, Subtitle `18px / 600 / 27px`, Body `16px / 300 / 24px`, Checklist `15px / 500 / 31px`, Inputs `14px / 400 / 21px`.
- **Animations**:
  - AOS scroll-reveal (`fade-up`, `zoom-in`, staggered `50ms–300ms` delays, `1000ms–1500ms` durations).
  - Owl Carousel smooth `1000ms` transitions + `3000ms` brand logo autoplay.
  - Diffused ambient card shadows (`-14px 35px 65px 5px rgba(0,0,0,0.10..0.15)`).

---

## Part 2: Authenticated Dashboard & App Shell (`?page=dashboard`)

### 2.1 App Shell & Navigation Structure
- **Sticky Header (`71px` height, `max-width: 1360px` inner container)**:
  - **Left Group**:
    1. Hamburger button (`30x25px`) toggling the `300px` fixed off-canvas left sidebar (`transition: left 0.3s ease-in-out`).
    2. Compact brand icon (`44x38px`).
    3. **Clickable Level & XP Pill**: Shows `Level X (Y%) +$Z.ZZ` and opens the Level Progress Modal.
    4. **Clickable Streak Pill**: Shows active streak days and opens the 6-day Welcome Bonus Streak Modal.
  - **Right Group**:
    - **Live Balance Pill (`102x46px`+)**: Wallet/coin icon + live dollar balance (`$X.XX`), clicking navigates directly to **Cashout**.
  - **Header Bottom Edge**: Full-width `3px` live level XP progress bar.
- **Off-Canvas Left Sidebar (`width: 300px`, slide-in from `-300px` to `0`)**:
  - Navigation links (`26px` SemiBold, `25px` vertical spacing): **Surveys**, **Cashout**, **Invite Friends**, **Settings**, **Help**, **Logout**.
- **Mobile Bottom Tab Bar (`<= 768px`, fixed bottom)**:
  - 5 icon + label tabs (`12px`): **Surveys**, **Games** (Playtime offerwall modal), **Cashout**, **Settings**, **Help**.
- **Toast System**: Fixed floating notifications (`width: 360px`, `transition: transform 0.3s ease-out, opacity 0.3s ease-out`).

### 2.2 Dashboard Main Content & Survey Card Anatomy
- **Header Row**: `<h1>Your Available Surveys</h1>` (`26px` Bold) + **Sort Switcher** (`Best` = `score DESC`, `Fastest` = `loi ASC`).
- **Dynamic Promo Slots**:
  - `#bonus-container`: Active Welcome Bonus Streak progress banner & Invite-a-Friend 10% commission banner.
  - `#featured-survey`: Highlighted high-payout / high-match survey banner.
- **Survey Grid (`flex-wrap` / responsive CSS Grid, `gap: 20px`)**:
  - **6-Element Survey Card Structure** (`padding: 35px 25px`, `border-radius: 10px`, subtle `1px` border + ambient shadow):
    1. **Payout**: Large `30px` ExtraBold currency amount (e.g., `$1.33`).
    2. **Duration**: Clock icon + minutes (`4 Min`).
    3. **Accent Divider**: Centered short horizontal accent bar (`margin: 13px auto 10px`).
    4. **Star Rating**: 5 filled accent stars.
    5. **Review Count**: User/review icon + numeric count.
    6. **Match / Popularity Score**: Bold fire badge (`🔥63`).
- **Empty State**: Clean card prompting user to enable push notifications or adjust profile when no surveys remain.

### 2.3 Authenticated Modals & Core Features
- **Level Progress Modal**: Current level, XP percentage, bonus earnings multiplier per completed survey.
- **6-Day Welcome Bonus Streak Modal**: Day 1–6 step tracker with progress bar and claimable streak bonus.
- **Invite-a-Friend Modal**: Unique referral code copy widget + unclaimed referral bonus claim CTA + list of invited friends.
- **Survey Lifecycle Flow**:
  1. Survey Preview Modal (payout, duration, match score, `"Start Survey"` CTA).
  2. Interactive Multi-Step Questionnaire Simulation (3 quick opinion questions with progress bar).
  3. Completion & Rating Modal (credits user balance + XP + streak, lets user submit 1–5 star survey rating).
- **Cashout / Rewards Page**:
  - Current redeemable balance + Transaction History Modal.
  - Category filters (`All`, `Cash`, `Gift Cards`, `Credit Card`, `Donations`).
  - Redeem Modal with denomination selector, recipient email input, minimum threshold progress bar, instant voucher/payout generation, and confirmation receipt.
- **Settings Page**:
  - Profile details (Display Name, Email), 16-language selector, Password update, Newsletter & Push Notification switches, Invite Code entry, Legal document modals, and Account Deletion modal.
- **Help Page**:
  - Searchable FAQ accordion, Survey Qualification Tips, and Support Ticket submission form.
- **Games Modal (Playtime)**:
  - Mobile-first / desktop-accessible partner game offers awarding XP & bonus cash.

### 2.4 Backend / API Capabilities Mapped to Supabase
- **Authentication**: Email/password check + signup/login + OAuth (Google, Apple, Facebook) via `@supabase/ssr` & `auth.users` trigger.
- **PostgreSQL Tables**: `profiles`, `surveys`, `survey_completions`, `rewards`, `payout_requests`, `referrals`, `support_tickets` — all protected by Row Level Security (RLS).
- **Demo Mode Resilience**: Seamless `localStorage`-backed fallback when `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not yet configured, allowing immediate interactive testing and clean `next build`.

---

## Part 3: Modern Pearl White Luxury Color Grading Transformation

| Token / Role | Original HeyPiggy | **Modern Pearl White (PearlPulse)** |
| :--- | :--- | :--- |
| **Primary Page Background** | `#FFFFFF` / `#FEFEFE` / `#F6F6F6` | **Soft Pearl White** `#FAF9F6` & `#F8F9FA` |
| **Elevated Cards & Surfaces** | `#FFFFFF` (`1px solid #E2EAF1`) | **Pure Crisp White** `#FFFFFF`, `1px solid #E5E7EB`, `shadow-sm` |
| **Primary Headings** | `#454545` / `#21272E` | **Deep Obsidian** `#111827` |
| **Secondary / Body Text** | `#545051` / `#5C5C5C` | **Slate Gray** `#4B5563` |
| **Primary Brand CTA & Sidebar** | Coral Red `#F15B53` | **Deep Indigo** `#1E1B4B` (CTAs, Sidebar, Mobile Bar) |
| **Luxury Accent & Highlights** | Coral `#F15B53` / Gold `#FDBA0F` | **Champagne Gold** `#C5A059` (stars, dividers, active rings, XP bar) |
| **Gamification / Success Tint** | Mint `#5FE6B9` / Cream `#FFF8DE` | **Soft Champagne Tint** `#FBF6EC` with `#C5A059` / **Emerald** `#059669` |
| **Dark Footer** | `#2D2D2D` | **Deep Obsidian** `#111827` with Champagne Gold accents |
| **Typography** | `Source Sans 3` (landing) + `Outfit` (app) | `Source Sans 3` (landing) + `Outfit` (dashboard/UI) via `next/font/google` |
