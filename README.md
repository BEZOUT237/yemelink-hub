# YEMELINK Hub

You are an expert React Native + Expo app generator. Create a complete, production-ready mobile application for the startup YEMELINK (a tech & digital media company / technologic hub).

Make everything professional, polished, and designer-crafted — stunning animations, glassmorphism, micro-interactions, and high-performance UX. Deliver code, assets placeholders, README, CI/CD config, and clear publish steps.

Brand / Identity (use verbatim)

Brand Name: YEMELINK

Slogan: "Online Products and Services"

Main color: Blue cyan #00bcd4

Background: Dark navy #0a0f1a

Font: Inter (or Poppins alternative) — modern, minimal. Include system fallbacks.

Logo: stylized YL (use provided yemelink-logo.jpg as reference)

Founder profile image: stephane-yemeli.png (place in Profile screen and About screen)

Replace these contact & content values exactly in the app:

WhatsApp number: +905057404314

Email: yemelink@gmail.com

Portfolio add: arkigai-group.com

Portfolio add: https://linktr.ee/YEMELINK

Adjust counters:

Years of experience: 2+

Projects: 16

Happy clients: 16

Add to “View Our Work” page (these exact entries):

SkillGap: https://skillgap-theta.vercel.app

yemelink Ai Automation Agency (YEMELINK.AAA): https://symphonious-pony-88095a.netlify.app

networker: https://preview--networker.lovable.app/

networker: https://networker.softr.app/

Social / Connect links (place in Home and Portfolio under a “Connect with us” section):

https://www.youtube.com/@YEMELINK2000

https://www.instagram.com/yemelink2000

https://www.tiktok.com/@yemelink

https://yemelink.blogspot.com

https://www.linkedin.com/company/105687625/admin/dashboard

Core App Purpose & Audience

The app is a central technologic hub for YEMELINK that:

showcases services and portfolio

lets users request quotes and contact the team

hosts an interactive community feed (text, images, video, links)

provides educational & marketing content (articles, tutorials, video)

includes an AI chat assistant for guidance (OpenAI or similar)

offers an optional premium zone for entrepreneurs (subscriptions / payments)

Target audience: Entrepreneurs, freelancers, students, and small business owners — francophone and international.

Platforms & Tech Stack (deliver real files)

Framework: React Native + Expo (Managed workflow)

Navigation: React Navigation (v6), deep linking support

UI: TypeScript + Styled Components or Tailwind (via nativewind) — components in TypeScript

Animations: React Native Reanimated v3 + Lottie for hero animations + gesture-handler for swipes + subtle Framer Motion style transitions (where possible)

Backend: Supabase (primary) with optional Firebase fallback snippets (auth, storage, database)

Storage: Supabase Storage or Firebase Storage for images / video uploads

Auth: Email/password + OAuth (Google, Apple) + phone (OTP via Supabase or Twilio)

Payments: Stripe (or Flutterwave placeholder) for subscriptions & premium access

Notifications: Expo Push Notifications + FCM/Apple Push cert placeholders

Chat & AI: OpenAI Chat API integration (configurable via OPENAI_API_KEY) + optional chat history stored in Supabase

Analytics: Expo Analytics + Sentry for crash reporting

CI/CD: GitHub Actions with Expo EAS build, and Netlify for any web preview

Testing: Jest + React Native Testing Library + Detox/E2E spec placeholder

Linting/Formatting: ESLint, Prettier, Husky pre-commit hooks

Localization: i18n-js or react-i18next — support French (fr) and English (en) by default

Accessibility: Ensure a11y labels, dynamic font-scaling, good contrast

Screens (complete list with purpose & key elements)

Provide each screen as a React Native screen component (TypeScript files), responsive design, and examples of demo/mock data.

Splash

Animated YL logo (Lottie + reveal animation)

Auto-redirect to Onboarding or Home

Onboarding (carousel)

3 screens: Quick intro, community & content, request a project

Skip / Continue

Auth (Login / Signup / Forgot password)

Social logins, email, passwordless login option

Home (Dashboard)

Welcome banner with YEMELINK logo, tagline, and CTA buttons (Services, Portfolio, Community, AI Assistant)

“Connect with us” links + social icons

Latest articles (horizontal scroll)

Featured project carousel with parallax effect

Quick action buttons: Request Quote, Chat, Create Post

Services List

Cards for each service (icon, short description, CTA "Request this service")

Services to include:

Web Full Stack Development

Mobile App Development (Android)

Graphic Design (logos, UI/UX)

Content Creation

Digital Marketing & Social Media

Persuasive Copywriting

Service Detail

Full description, pricing tiers (free/premium), FAQ, sample portfolio items, Request form / WhatsApp contact (use +905057404314)

Portfolio / Our Work

Grid / masonry with screenshots, case study modal, testimonials

Include the added external links and “yemelink Ai Automation Agency” + networker links

“Connect with us” social block (same links as above)

View Project (Modal)

Screenshots carousel, technologies used, project summary, client testimonial, link to live demo

Contact / Quote Request

Fields: Name, Email, Service Type (dropdown), Message, Attachments

Submit to Supabase + send email to yemelink@gmail.com and optional WhatsApp link to +905057404314

Confirmation screen & push notification on admin

Community Page (Social Feed) — critical

Users can post: text, image, video, link

Post composer with camera & file upload, preview before post

Like, Comment, Share, Report

Moderation tools for admins (delete, pin, ban user) in Admin Panel

Infinite scroll, optimistic updates, skeleton loaders, and rich media handling

Blog / Learn (CMS)

List of articles, video posts, tutorial categories

Article detail with embedded video player, code snippets, tags, and read time

Admin area to create/edit articles (also accessible in Admin Panel)

AI Chat Assistant

Chat UI with streaming responses, message typing indicator, suggested prompts, and ability to escalate to human support or request a quote

Use OPENAI_API_KEY env variable (configurable)

Save chat history for logged-in users in Supabase

Profile

Avatar (use stephane-yemeli.png for founder profile example), bio, contact buttons, membership status, post history

Premium Zone

Paywalled content (masterclasses & templates) — purchase via Stripe or Flutterwave integration; subscription handling and receipt view

Admin Panel (in-app or web admin)

Manage users, posts, portfolio items, articles, view analytics, manage payments, and content moderation

Admin-only toggles for feature flags and maintenance mode

Settings

Notification preferences, language toggle (English / French), privacy & GDPR settings, logout, and account deletion

Onboarding Completion / Payment Success / Error states

Clear UX and toasts for errors and success

Components (reusable)

Button, IconButton, Card, ServiceCard, ProjectCard, PostComposer, FeedItem, Avatar, Modal, BottomSheet, Toast, Badge, Chip, Input, Form, Select, ImageUploader, VideoPlayer, SkeletonPlaceholder, AnimatedHeader, ParallaxCarousel, RichTextRenderer, OAuthButton, PaymentCard, SubscriptionBanner.

Design rules: borderRadius 16px, glassmorphism panels, soft shadows, spacing scale (4/8/12/16/24/32), typographic scale. Use design tokens file (/src/theme/tokens.ts).

Animations & Micro-interactions (precise)

Hero splash: Lottie vector animation (0.8s fade + scale + spring reveal)

Page transitions: Reanimated shared-element transitions — duration 360ms, easing easeOutCubic

Buttons: subtle scale on press (0.96) + ripple / opacity feedback

Card hover (web): translateY -6px + shadow intensify

Feed load: skeleton loaders then 200ms staggered fade-in of posts

Image modal open: shared element zoom (0 → full screen) with spring

Like animation: heart burst with 6 particles (specific Lottie animation)

Form validation: inline error shake animation using Reanimated spring

Include animation timing variables in theme: easeInOut: cubic-bezier(.4,0,.2,1), springConfig etc.

Data & API Contracts (sample endpoints + supabase)

Provide dummy endpoints and sample payloads. Supply Supabase table schemas.

Sample Supabase tables

users (id, name, email, avatar_url, role, created_at)

projects (id, title, description, images[], url, client_name, tech_stack[], created_at)

posts (id, author_id, type[text/image/video/link], content, media_url, likes, comments_count, created_at)

comments (id, post_id, author_id, content, created_at)

articles (id, title, slug, body, author_id, tags[], published_at)

chats (id, user_id, messages(jsonb), created_at)

payments (id, user_id, stripe_session_id, status, amount, created_at)

API actions (REST or GraphQL placeholders)

POST /api/quote — body {name,email,service,message} → stores in Supabase + mailer + WhatsApp fallback

POST /api/posts — create community post (auth required)

GET /api/feed?page=1 — paginated feed

POST /api/contact — contact form

POST /api/stripe/session — create checkout session

POST /api/chat — forward to OpenAI + store messages

GET /api/projects — portfolio list

Deliver example wrapper utilities: src/lib/api.ts, src/lib/supabaseClient.ts, src/lib/payments.ts, src/lib/notifications.ts.

Environment & Secrets (example .env.example)
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon
SUPABASE_SERVICE_ROLE_KEY=service_role_key
OPENAI_API_KEY=sk-...
STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
EXPO_PUSH_KEY=...
SENTRY_DSN=...
WHATSAPP_NUMBER=+905057404314
CONTACT_EMAIL=yemelink@gmail.com

Folder Structure (recommended)
/src
  /assets
    yemelink-logo.jpg
    stephane-yemeli.png
    lottie/
  /components
  /screens
  /navigation
  /services
  /lib
  /theme
    tokens.ts
    colors.ts
    typography.ts
  /hooks
  /contexts
  /utils
  /constants
  /i18n
  /types
  App.tsx
/eas.json
/app.json
/README.md
/.github/workflows/ci.yml

Demo Content & Placeholders

Include seeded demo data: 3 demo projects, 8 blog posts, 12 community posts, 2 demo users (one admin).

Show founder profile stephane-yemeli.png as example on About and Founder section.

Portfolio should include links and previews for arkigai-group.com and https://linktr.ee/YEMELINK and the three added project URLs.

Design Assets & Exports

Provide icon set (SVG/PNG) for all service cards and nav icons.

Provide Lottie JSON for splash + micro animations (or placeholders with notes).

Provide style tokens & Tailwind config if using nativewind.

Provide a Figma spec file stub (README: “Figma export / style guide included — colors, typography, spacing, components”).

Accessibility, Privacy & Compliance

Add accessibility labels & roles for UI controls.

Respect GDPR: data export & delete endpoints, cookie/privacy page.

Provide a Privacy Policy & Terms template pages (editable).

Secure API keys in env & never commit secrets. Use serverless function for Stripe & OpenAI usage to avoid exposing secret keys.

Testing & QA

Provide unit tests for core components (Jest + RN Testing Library).

Provide one E2E flow in Detox: signup → create post → like post → request quote.

Provide performance checks notes: Album images compressed, lazy-loading, CDN for assets.

CI / CD & Publish Steps

Include GitHub Actions pipeline:

lint → test → eas build (android & ios) → publish to Expo or upload to stores using eas submit.

Provide scripts in package.json: start, build:android, build:ios, lint, test, e2e.

Provide README.md with step-by-step publish checklist for Play Store & App Store (icons, screenshots, privacy policy URL, support email yemelink@gmail.com).

Expo commands example

yarn
yarn start
yarn ios (or) yarn android
eas build -p android
eas build -p ios
eas submit -p android --latest

Security & Rate Limits

Implement server-side rate-limits on chat and contact endpoints.

Sanitise uploaded files and validate media MIME types.

Use Supabase Row Level Security with policies for posts and projects.

Admin Deliverables

When generation completes, produce:

Full source code repo (TypeScript) with commit history & clear README.

env.example and developer setup instructions.

Admin panel UI (web) or in-app admin access with seeded admin account.

Play Store / App Store asset templates (title, short/long description, keywords, screenshots — en/fr).

Exported design tokens + Lottie placeholder files.

CI/CD config and eas.json ready to run.

Tests & code coverage report.

UI / Copywriting / Localization

Use crisp marketing copy in both French and English by default (i18n keys provided).

Keep copy short and persuasive for CTAs.

Use founder story on About page: include name Stéphane Yemeli, short bio, and stephane-yemeli.png.

Acceptance Criteria (what “perfect” means)

App runs in Expo and builds with eas build without errors.

All screens implemented and navigable.

Community feed fully functional with create, read, like, comment, and moderation actions.

Contact/Quote form stored to Supabase and sends email to yemelink@gmail.com.

Social “Connect with us” block visible on Home & Portfolio with the exact links provided.

AI chat can respond via OpenAI with streaming & history saving (requires valid API key).

Payments flow can create a Stripe session (keys required) and gate premium content.

Push notifications configured and testable using Expo push tokens.

Project counts and metrics visible and changed to 2+, 16 projects, and 16 happy clients.

All animations are present and tuned (durations & easing provided).

README includes dev setup, build & publish steps, and environment variables.

Styling & Micro-specs (copy to theme)

borderRadius: 16px for cards & modals

primary: #00bcd4 ; background: #0a0f1a ; mutedGray: #6b7280

shadow: 0 12px 30px rgba(10,15,26,0.6) (subtle)

typography: H1 28, H2 22, Body 16, Small 12

Buttons: height 48, padding 16, radius 12

Small UI copy examples (English + French)

Home Hero Title (EN): “YEMELINK — Online Products and Services”

Home Hero Subtitle (FR): “Hub technologique : produits en ligne et services”

CTA: “Request a quote” / “Demander un devis”

Final notes for the generator

Create everything in TypeScript, fully typed.

Use best practices: separation of concerns, SOLID-ish component approach, small components, good folder structure.

Include clear TODOs where API keys or credentials are required.

Keep UI polished and pixel-perfect to the brand.

Provide a DEMO_USER admin credentials (email: admin@yemelink.test, password: Yemelink123!) in seeded local dev for testing.

Quick checklist for content replacements (do not forget)

Replace WhatsApp phone: +905057404314

Replace email: yemelink@gmail.com

Founder profile: stephane-yemeli.png

Add portfolio links: arkigai-group.com, https://linktr.ee/YEMELINK

Counters: 2+ years, 16 projects, 16 happy clients

Add work links under View Our Work (three entries above)

Add social links in Home & Portfolio “Connect with us”

Create a stunning web application for YEMELINK with all the core functionality you described:

Beautiful responsive design (mobile-friendly PWA)

All the screens and features adapted for web

Supabase integration for backend

AI chat assistant

Community feed with posts, likes, comments

Portfolio showcase

Contact/quote forms

Admin panel

Internationalization (EN/FR)

All your brand colors, content, and links

Would you like me to build this as a web application instead? It would:

Work on all devices (desktop, tablet, mobile browsers)

Be installable as a PWA (Progressive Web App) on phones

Include all the features, animations, and functionality you described

Use your exact branding, colors, and content

Please confirm and I'll create a professional, production-ready web app with:

Glassmorphism design with your brand colors (#00bcd4, #0a0f1a)

All screens (Home, Services, Portfolio, Community, AI Chat, Profile, Admin, etc.)

Working contact forms, social links, and portfolio entries

Community feed with full CRUD functionality

AI chat integration ready for OpenAI

Responsive design that looks great on mobile.

Do it very well, beautiful, responsive, with google and email or phone number authentification and profile management plus community feed participation posibility for users, and build a admin interface where I'll be able to manage absolutely everything! the beautiful animations and scrolling effects should captivate users and the previous projects thumbnails should be their real interfaces! also fill the blog page with youtube videos from https://www.youtube.com/@YEMELINK2000?sub_confirmation=1 and articles from https://yemelink.blogspot.com. please do it well cause the minimum for the next big tech campany is to have an amazing website! and make it ready to deploy on github and on vercel now!

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a65bbe93-4805-4109-9d85-0502989ed739).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
