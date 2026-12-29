# Dhreeti Clinic Website — Authoritative Guidelines (`GEMINI.md`)

Always follow these rules for every edit, content update, PR, and review on `dhreetiindia-svg/dhreeti-clinics-website`.

## 1. Medical Ethics & NMC Compliance (MANDATORY)
- Follow the latest **National Medical Commission (NMC)** ethical communication guidelines.
- Use strictly factual, calm, patient-friendly language. **Never** use exaggerated claims ("best", "No. 1", "guaranteed cure", "miracle", "painless", etc.).
- **Doctor degrees (STRICT):**
  - **Dr. Ganesh Pandey** — **MBBS**, Consultant Physician, **NMC Reg. No. 106994**
  - **Dr. Pragya Rajesh** — **MBBS**, Consultant Obstetrician & Gynecologist, **NMC Reg. No. 106992**
  - Do **NOT** state MD, MS, or any other postgraduate degree for either doctor.
- Educational health guides must include a clear medical disclaimer, emergency guidance (**112**), and a `Reviewed by` attribution line.

## 2. Verified Clinic Facts (KEEP CONSISTENT EVERYWHERE)
- **Clinic Name:** Dhreeti Clinic (Entity: *Dhreeti Healthcare and Research Private Limited*)
- **Address:** Near D.E.O. Office, Maulabag, Ara (Arrah), Bhojpur, Bihar — 802301
- **Phones:** `+91 99015 15300`, `+91 92797 97955`
- **Email:** `dhreeti.india@gmail.com`
- **OPD Timings (IST):**
  - Monday – Friday: **8:00 AM – 2:00 PM** and **4:00 PM – 6:00 PM**
  - Saturday & Sunday: **8:00 AM – 12:00 PM**
- **Normal Delivery:** Conducted on-site at Dhreeti Clinic, with referral coordination to a higher centre when specialised or surgical care is needed.
- **Day-Care Facility:** Patients are observed during the day; discharged if condition is satisfactory, or referred to a higher centre when required.
- **In-House Pharmacy Policy:** Dispenses prescription medicines **strictly for clinic and OPD patients only**. Dhreeti Clinic does **NOT** offer online pharmacy sales or online medicine transactions.

## 3. Multilingual Rules (English / Hindi / Urdu)
- Every new page and UI component must support **all three languages**: `en` (English), `hi` (Hindi), and `ur` (Urdu with `dir="rtl"`).
- Call `useLang()` **only** inside components rendered **inside** `<SiteLayout>` (`LangProvider`).
- Use logical Tailwind classes (`start-`, `end-`, `ps-`, `pe-`, `text-start`) and `dir="ltr"` on phone numbers/emails.
- Keep WhatsApp form submissions in English so the clinic team reads every enquiry consistently.

## 4. Technical & SEO Architecture
- **Build command:** `node scripts/generate-routes.mjs && vite build && node scripts/prerender-routes.mjs`
- **Routing limit:** `src/routes/` supports **flat files only** (no subfolders, no `$param` or dotted nested filenames).
- When adding a new route:
  1. Add `src/routes/<slug>.tsx`
  2. Add its static SEO entry (and JSON-LD if clinical/FAQ) to `scripts/prerender-routes.mjs`
  3. Add its URL to `public/sitemap.xml` and `public/llms.txt`
- **Deprecated pages:** `/feedback` (`StaffFeedbackForm`) is permanently removed. Keep only `/patient-feedback` (linked from header & homepage, intentionally omitted from footer).
- **No external dependencies** without explicit need. Keep `prefers-reduced-motion` support intact in `src/styles.css` and `MotionEffects.tsx`.
