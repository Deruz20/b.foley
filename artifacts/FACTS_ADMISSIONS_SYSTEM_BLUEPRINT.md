# Admissions Portal & Parent Application System Blueprint
**Reference System:** Bishop Foley Catholic High School (`BFCHS-MI` / `memberId=15561`) — FACTS SIS Admissions Online + Nelnet Identity SSO + Archdiocese of Detroit HSPT Portal  
**Source Evidence:** Direct visual inspection of 37 sequential end-to-end screenshots captured on `2026-12-10` (`08:47:42`–`09:41:46`, including the 5 initial auth/onboarding captures plus 32 logged-in portal captures) and the previously localized public OA styles (`bfchs-mi.client.factsmgt.com/oa/`).  
**Purpose:** Complete functional, UI/UX, field-level schema, validation-state, and architectural specification so any developer or coding agent can build an equivalent proprietary admissions & parent application system without needing to create an account on the live reference portal.

---

## 1. System Topology & End-to-End User Journey

The live admissions platform spans five decoupled sub-systems stitched together via OAuth2/OIDC redirects, iframe embedding, and external deep-links:

```mermaid
flowchart TD
  A["1. Public Website<br/>(Apply Now CTA)"] --> B["2. Anonymous Admissions Landing<br/>/admissions-parent/home<br/>(FACTS OA wrapper + public overview)"]
  B -->|"Create an Account"| C["3a. Identity Gateway<br/>sis.factsmgt.com/accounts<br/>(District Code + Email Invite)"]
  B -->|"Application Login"| D["3b. OIDC Sign-In Gateway<br/>sis.factsmgt.com/accounts/Account/Login<br/>-> login.nelnet.net/login/sign-in"]
  C -->|"30-day Email Link"| E["3c. Full Account Registration<br/>login.nelnet.net/register/{token}?tenantKey=..."]
  E --> F["3d. Passkey / MFA Enrollment<br/>login.nelnet.net/mfa"]
  D --> G["4. Logged-In Parent Application Portal<br/>/admissions-parent/en-us/apply"]
  F --> G
  G -->|"Create a New Student Application"| H["4a. Student Seed Modal/Form<br/>(Name, DOB, Grade, Term)"]
  H --> I["4b. 13-Step Wizard Form<br/>(path=/oa/app_edit.cfm&studentId=...)"]
  I -->|"HSPT Register Link"| J["5. External Placement Test Portal<br/>stsusers.com/.../detroit.php"]
  I --> K["4c. Application Review + PDF Export + Submit"]
  G -->|"Log Out"| L["3e. Logout Security Screen<br/>login.nelnet.net/logout/logged-out"]
```

---

## 2. Authentication, Onboarding & Identity Architecture

> **Note:** Live tenant/session identifiers and personal test emails from captures are intentionally omitted or generalized below.

### 2.1 OIDC Gateway (`sis.factsmgt.com/accounts/Account/Login`)
- **Brand Header:** Centered `FACTS (A nelnet Company)` SVG/logo on clean `#FFFFFF` background.
- **Centered Card (`Sign in to {DISTRICT_CODE}`):**
  - Primary CTA button 1 (`#164466` dark navy): **`Create Account`**
  - Primary CTA button 2 (`#164466` dark navy): **`Log in`**
- **Footer:** Left-aligned minimal links: `About FACTS` | `Privacy`.

### 2.2 Create Account Request (`sis.factsmgt.com/accounts/password/create`)
- **Card Header (`#164466` dark navy banner):** `Create Admissions Parent Account`
- **Language Selector:** Dropdown right-aligned inside card (`English` default).
- **Inputs:**
  - `District Code` (pre-filled & locked/scoped to school code, e.g., `BFCHS-MI`)
  - `Email Address` (text/email input)
- **Actions:** `Back to Admissions` link | Solid button **`CREATE ACCOUNT`** | Footer prompt: `Already have an account?` -> `Login`.
- **Confirmation View (`Create Account Request Sent`):**
  > *"A Create Account link has been sent to your email. Please click the link in the email to create your account."*  
  > *"If you do not receive the Create Account request, please check your spam folder or contact your school."*

### 2.3 Email Verification Invitation
- **Subject:** `Create your account for {School Name}`
- **Sender:** `FACTS <noreply@...>`
- **Body Structure (centered white email card on `#E5E5E5` canvas):**
  - Top School Logo banner + gold divider rule (`#E3BA12`)
  - Body text: *"You've been invited to create an account for {School Name}. Please click the button below to complete the process. This will expire in 30 days."*
  - Pill CTA button (`#006B9E` blue): **`Register`** -> points to tenant registration URL (`/register/{inviteToken}?tenantKey={schoolSlug}`)
  - Plain-text fallback copyable URL underneath
  - Bottom gold rule (`#E3BA12`) + support phone (`(866) 441-4637`) + *"Please do not reply to this email. This mailbox is not monitored."*

### 2.4 Full Identity Registration Form (`login.nelnet.net/register/{token}`)
White bordered vertical form container beneath slim branded header (`School Logo` left, `Language v` globe dropdown right, gold accent border):
- **Section 1 — Login Information:**
  - `Username *` (allowed chars hint: `Letters, numbers and @ # $ % ^ & * ( ) _ - + are allowed`)
  - `Password *` (masked input with visibility eye toggle)
  - `Confirm Password *` (masked input with visibility eye toggle)
  - **Live Right-Side Password Complexity Checklist (red X -> green check as satisfied):**
    - No leading or trailing spaces
    - At least 12 characters
    - At least one letter
    - At least one number
    - At least one special character (`@#$%^&*()_-+`)
    - Only supported special characters
- **Section 2 — Personal Information:**
  - Row 1 (3 columns): `First Name *` | `Preferred First Name` | `Last Name *`
  - Row 2 (2 columns): Left: `Email *` (pre-populated & verified from invite) + `+ Add Email` link; Right: Stacked `Mobile`, `Home`, `Office` phone inputs with country dial-code flag picker (`US +1` default)
  - Row 3 (2 columns): `Preferred Language *` (`English` dropdown) | `Timezone *` (browser-detected dropdown, e.g., `(GMT +3:00)`)
- **Section 3 — Address:**
  - Stacked full-width inputs: `Address` | `Apartment, Suite, etc. (Optional)` | `City` | `Country` (`--Select--` dropdown)
- **Section 4 — Authentication Questions:**
  - Prompt: *"Please select and answer two Authentication Questions or enter your own questions and answers. These questions ensure that your account information remains private and secure."*
  - Row 1: `Authentication Question 1 *` (`Select a suggested question or enter your own`) | `Authentication Question 1 Answer *`
  - Row 2: `Authentication Question 2 *` | `Authentication Question 2 Answer *`
- **Actions:** `Save` | `Cancel`.
- **Footer:** `Terms of Use ↗` | `Privacy Policy ↗` | Copyright notice.

### 2.5 MFA & Passkey Setup Prompt (`login.nelnet.net/mfa`)
Triggered immediately after saving registration:
- Card Title: **`Secure your account`** — *"You can update this from your profile at any time."*
- Option Card 1: **Passkey** (`Recommended` badge) — *"Use your PIN, face, or fingerprint — no password needed."* -> Button **`Set up passkey`**
- Option Card 2: **Multi-factor authentication** — *"Enter a one-time code from your email or authenticator app each time."* -> Button **`Set up multi-factor authentication`**
- Skip Link: **`Remind me later`** -> proceeds into Application Portal session.

### 2.6 Returning Sign-In & Logout Security Flows
- **Two-Step Sign-In (`login.nelnet.net/login/sign-in`):**
  1. Step 1: `Email or username *` input -> **`Continue`** pill button (`Forgot username?` link) OR divider **`Sign in with a passkey`**.
  2. Step 2: Locked username summary card with `Change` action -> **`Password *`** (gold focus ring, eye toggle) -> **`Sign in`** (`Forgot password?`).
- **Logout Screen (`login.nelnet.net/logout/logged-out`):**
  - Lock icon + **`Session Logged Out`** / **`Security Notification`**:
    > *"For your protection, we ask that you close all browsers to help prevent someone else from accessing your account information. All account information pages you've previously viewed will remain in your browser's memory, allowing others to access them until your browsers are closed."*

---

## 3. Portal Chrome, Visual Design Tokens & Wizard Navigation Mechanics

All `/oa/` authenticated screens share the school-branded portal shell layered over the full-bleed fixed graduation backdrop (`/images/admissions/BFC_Background_For_ApplicationFACTS.jpg`):

| Element | Observed Styling & Behavior |
|---|---|
| **Top Utility Bar (`#header-bar`)** | Full-width `#161616` strip. Left/Center horizontal nav: `Back to School Website`, `Admissions Online`, `Application`. Right account widget (`#user_info`): `Logged in as {First Last}` + `(Log Out)` + `Edit My Profile`. |
| **Brand Banner (`#banner`)** | Full-width `#FFFFFF` strip with centered `960px` dual logo graphic (`FACTS_New_Banner_BFCHSMI.jpg`). |
| **Main Container (`#page_container`)** | Centered `960px` container (`max-width: 92%` below `960px`), `#FFFFFF` background, `3px solid #E3BA12` outer border (or `#E3BA12` 1px/split border in wizard mode) with subtle bottom drop shadow (`content_shadow.png`). |
| **Logged-In Wizard Split Layout** | Left column `.left_menu_column` (~`27%` width, `#161616` dark background, `#E3BA12` hairline cell borders); Right column `.page_content.inside_page` (~`71%` width, `#FFFFFF` background). |
| **Left Sidebar Header** | Displays active applicant context at top of `.left_menu_column`: `{Student Full Name}`, `Year: {YYYY-YYYY}`, `Grade: {GG}`. |
| **Sidebar Validation State Badges** | Clicking `Save`, `Save & Next >`, or `< Save & Back` triggers server/section validation and updates each sidebar row's left circular `25x25px` status badge: **Yellow circle with `!`** (`form_errors`) if any required field in that section is missing/invalid; **Green circle with `✔`** (`form_completed`) if all required fields in that section are valid; **No icon** if not yet visited/saved. |
| **Floating Sticky Section Bar (`#floating_header`)** | Appears inside long sections (Observed on `Primary Residence` & `Secondary Residence`): `#FFFFFF` top title bordered `#E3BA12`, `#161616` sub-bar below containing a white button **`Jump to >`** (collapsed by default via `.form-nav` toggle to jump directly to anchors like Household/Parent/Grandparent sections without scrolling). |
| **Fixed Bottom Action Bar (`#bottom-bar`)** | Full-width `#161616` fixed strip anchored at `bottom: 0` (`height: 40px`, top border `1px solid #E3BA12`) containing up to 3 compact buttons depending on current step: `< Save & Back` (omitted on step 1), `Save` (omitted on Instructions & Review), `Save & Next >` (`Next >` on Instructions step). |
| **Section Styling Tokens** | Typography: `Open Sans, Verdana, Geneva, sans-serif`, `13px` body (`#4D4D4D`), page titles `24px` `font-weight: 300`, subsection headings `#E3BA12` / `#D59F0F` (`19px` or bold gold labels like `Most Recent School Attended`, `Household 1`, `Grandparent Household`, `Teacher Recommendation`), required asterisks `*` in `#FF0000`, dashed dividers (`1px dashed #000000`) between sub-blocks. |
| **Footer (`#footer`)** | `#EAAB03` solid gold band with white bold links (`Back to School Website`, `Admissions Online`, `Application`) and credit line (`Powered by FACTS Student Information System, \| Providers of Application`). |

---

## 4. Logged-In Parent Dashboard & Student Seeding

### 4.1 Application Home (`path=/oa/login.cfm` after login)
- **Heading:** `Application`
- **Greeting:** `Welcome {Parent First Name}. You are currently logged in.`
- **Empty State:** Button **`Create a New Student Application`**.
- **Populated State (`You have {N} student application(s) created:`):**
  - **Table Columns (`#E3BA12` bold gold column headers):**
    1. `Student` -> clickable `{Last, First}` link (opens wizard at `app_edit.cfm&studentId={id}`)
    2. `School Year Applied` -> e.g., `2027-2028`
    3. `Grade Level Applied` -> e.g., `09`
    4. `Application Status` -> `Start Application` (pre-entry) transitions to **`Open (edit)`** once started (or Submitted/Complete post-submission)
    5. `Forms Access` -> *(blank while application is in Open/unsubmitted state; likely populates supplemental form links once submitted/accepted)*
    6. `Admissions Progress Status` -> **`Status`** toggle link
    7. Action Column -> **`Delete`** link
  - **Expandable Inline Panel — `Admissions Progress Status` (6 read-only checklist items with status boxes):**
    1. `High School Placement Test Score`
    2. `Discipline Record Form`
    3. `Teacher Recommendation Received`
    4. `Transcripts Received`
    5. `In-Person Meeting at BFC (optional)`
    6. `Enrollment Submitted`
  - **Bottom Action:** Button **`Create a New Student Application`** (supports multi-child family households).

### 4.2 `Create a New Student Application` Form
Rendered inline above the footer when clicking `Create a New Student Application`:
- `Student First Name *` (text)
- `Student Middle Name` (text)
- `Student Last Name *` (text)
- `Student Suffix` (text)
- `Student Date of Birth *` (text `mm/dd/yyyy`)
- `Apply to` group:
  - `Grade:` `<select>` (`09`, etc.)
  - `Application:` `<select>` (e.g., `2027-2028 - Online Application`)
- **Action:** **`Submit`** button -> inserts student record, generates `studentId`, and returns to populated Dashboard table (`&app_created={studentId}`).

---

## 5. Complete 13-Step Application Wizard Schema (`app_edit.cfm`)

Below is the exact navigation order, verbatim UI text, field-level contract, and conditional branching logic observed across all 13 sections:

### Step 0: `Instructions & Resources` *(Info-only; `Next >` button)*
- **Title:** `Instructions & Resources`
- **Intro:** *"Welcome to Bishop Foley High School's Online Application. We have designed our online application process to make applying as simple as possible."*
- **Subsections:**
  - `Instructions`: Explains the sidebar validation badges (yellow `!` vs green `✔`), `Application Review` PDF print capability, and how completing all required forms reveals a **`Submit Application`** form.
  - `Application Checklist`:
    - Submit completed Online Application
    - Upload in application or submit directly to Admissions Office: High School Placement Test Score; Transcripts and Discipline Record (submitted by current school); IEP, 504 or Accommodations Forms (if applicable)
    - Schedule: In-Person Meeting at BFC; Placement Test (if applicable)
  - `Admissions Status Tracking`: Tracks submitted status, supplemental forms receipt, and printable copy via parent account.
  - `Registration and Enrollment`: Post-acceptance enrollment workflow notice.
  - Contact line: `(248) 658-2038` or `admissions@bishopfoley.org`.

---

### Step 1: `Applicant Information`
**Subtitle:** *"Please fill in the following fields about the applicant as thoroughly as possible."*

| Field Label | Type | Required | Notes / Options |
|---|---|---|---|
| `Student Name` | Read-only + `(Change)` link | Prefilled | Seeded from step 4.2 (`First Last`); `(Change)` allows inline correction |
| `Preferred Name` | Text input | No | |
| **Subsection: Student Address** | | | |
| `Street Address *` | Text input | Yes | |
| `City *` | Text input | Yes | |
| `Country *` | `<select>` | Yes | Default: `United States (USA)` |
| `State *` | `<select>` | Yes | |
| `Zip *` | Text input | Yes | |
| **Subsection: Demographics & Flags** | | | |
| `Student Date of Birth *` | Date text (`mm/dd/yyyy`) | Yes | Prefilled from seed form |
| `Gender *` | `<select>` | Yes | |
| `Is your student transferring from another high school? *` | Radio (`Yes` / `No`) | Yes | |
| `Are you an international student? *` | Radio (`Yes` / `No`) | Yes | |
| `Does your student have a current IEP/ Non-Public Service Plan, a 504 Accomodation Plan, or a school approved accomodation plan completed by your school district? *` | Radio (`Yes` / `No`) | Yes | *(Note spelling in live UI: "Accomodation"/"accomodation")* |
| `Does your student have a documented local or school generated accommodation plan?` | Radio (`Yes` / `No`) | Yes | Marked `Required` in Review audit even without red `*` next to prompt? Review showed `* Yes No` on form and `Required` highlight! |
| `Are you considering applying for financial aid?` | Radio (`Yes` / `No`) | Yes | Marked `Required` (`* Yes No`) |
| **Subsection: `Which extracurricular activities are you interested in?`** | 3-Column Checkbox Grid (36 items) | No | Alphabetized down columns:<br>**Col 1:** Art Club, Basketball, Broadcast Club, Choir, Dance Company, Figure Skating, Golf, Lacrosse, National Honor Society, Softball, Swim & Dive, Volleyball<br>**Col 2:** Band, Book Club, Catholic Athletes for Christ, Cross Country, Drama Club, Football, Hockey, Medical Science Club, Robotics Team, Student Ambassador Club, Tennis, Wrestling<br>**Col 3:** Baseball, Bowling, Cheer, Culinary Club, Esports Team, Forensics Team, Key Club, Music Ministry, Soccer, Student Council, Track & Field |

---

### Step 2: `Current and Previous Schools`
**Subtitle:** *"Please provide all schools attended in the last three years excluding elementary schools (grades K-5)."*

- **Top Toggle:** `Has the student previously attended another school?` -> Radio (`Yes` / `No`)
  - When `Yes` is selected, reveals repeatable block **`Most Recent School Attended`** (`School 1`), followed by another chained question `Has the student previously attended another school?` (`Yes` / `No`) -> reveals **`Second Most Recent School Attended`** (`School 2`), and another chained `Yes` / `No` toggle at bottom (`[Additional slots if Yes]`).
- **Per-School Block Schema:**
  - `School Name *` (Text, Required)
  - Subsection **`Address`**: `Street Address` (Text), `City` (Text), `State` (Text), `Zip` (Text)
  - `Phone` (Text)
  - `From Date *` (Text, Required)
  - `To Date *` (Text, Required)
  - `Grade Completed *` (Text, Required)
- **Bottom Field (below last school toggle):**
  - `Grades Attended: *` (Wide text input, Required)

---

### Step 3: `Religious Affiliation`
**Subtitle:** *"Please fill in the following fields about the applicant's religious affiliation. Response is for demographics only; does not have an impact on acceptance."*

- `Religious Affiliation *` (`<select>`, Required)
- `Current Church/Congregation/Faith Community` (`<select>`, Optional)
- *(Revealed in `Application Review` schema: selecting/associating a Church/Parish tracks optional `Phone`, `Street Address`, `City`, `State`, `Zip` — conditionally displayed `[Exact Yes/option trigger not expanded in capture]`)*

---

### Step 4: `Primary Residence` *(Has `#floating_header` with `Jump to >`)*
**Subtitle:** *"Please answer the following questions about the applicant's **primary** custodial household."*

1. **Section Header:** `Household 1` (gold header)
2. **Subsection: `Home Address`** + helper action link **`Copy From Applicant`** (copies applicant Street/City/Country/State/Zip cleanly into Household 1):
   - `Street Address *`, `City *`, `Country *` (`United States (USA)`), `State *`, `Zip *`, `Home Phone`
3. **Primary Contact Designator:**
   - Prompt: *"Which parent would you like to designate as the primary contact? The primary contact will be the main contact for all online financial forms, permission forms and informational emails."*
   - `<select> *` (Required — likely populates First Parent / Second Parent once entered or static options)
4. **2-Column Parent / Guardian Grid (`First Parent / Guardian` | `Second Parent / Guardian (leave blank if not applicable)`):**
   - Notice: Column 1 is required (`*`); Column 2 shows `*` asterisks visually on the same fields in the template if a Second Parent is provided, while `Application Review` confirms only `First Parent / Guardian` is flagged red `Required`!
   - **Per-Parent Field Schema (23 fields each):**
     - `Last Name *`, `First Name *`, `Middle Name`, `Suffix`
     - `Salutation *` (`<select>`), `Relationship to Applicant *` (`<select>`)
     - `Custodial Rights? *` (`Yes`/`No`), `Financial Responsibility? *` (`Yes`/`No`), `Receive Correspondence? *` (`Yes`/`No`)
     - `Marital Status *` (`<select>`)
     - `Email Address 1 *`, `Confirm Email Address *`
     - `Email Address 2`, `Confirm Email Address 2`
     - `Work Phone` + `Ext.`
     - `Cell Phone *`
     - `Occupation`, `Job Category` (`<select>`)
     - `Employer`, `Employer Address`, `Employer City`, `Employer State`, `Employer Zip`
5. **Repeatable Grandparent Section (nested inside Primary Residence):**
   - Trigger: `Are there grandparents related to the student?` -> Radio (`Yes` / `No`)
   - When `Yes`, reveals **`Grandparent Household`** (`Address`: `Street Address *`, `City *`, `Country *` USA, `State *`, `Zip *` + 2-column **`Grandparent One`** | **`Grandparent Two (leave blank if not applicable)`** with `Last Name *`, `First Name *`, `Email Address`, `Confirm Email Address`), followed by:
   - Chained Trigger: `Is there another set of grandparents related to the student?` -> Radio (`Yes` / `No`) (observed adding a 2nd `Grandparent Household` block!).

---

### Step 5: `Secondary Residence` *(Has `#floating_header` with `Jump to >`)*
- **Top Toggle:** `Does the applicant have a parent / guardian that lives at another address?` -> Radio (`Yes` / `No`; default `No` marks section complete cleanly)
- **When `Yes` is selected:** Reveals `Household 2` containing an identical structure to `Primary Residence` (`Home Address` + Primary Contact `<select>` + 2-column `First Parent / Guardian` & `Second Parent / Guardian` 23-field blocks + bottom `Are there grandparents related to the student?` Yes/No toggle — note `Application Review` confirmed when `Secondary Residence = No`, no fields inside Household 2 are required).

---

### Step 6: `Siblings`
**Subtitle:** *"Information is considered when determining eligibility for financial aid and scholarships."*
- **Top Toggle:** `Does the applicant have any siblings?` -> Radio (`Yes` / `No`)
- **When `Yes` is selected:** Reveals repeatable **`Sibling {N}`** block (`Sibling 1` shown) + **`Add Another Sibling`** button:
  - `Sibling Name *` (Text, Required)
  - `Age` (Short text)
  - `Date of Birth` (Text `mm/dd/yyyy`)
  - `Gender` (`<select>`)
  - `Grade *` (Text, Required)
  - `Current School` (Text)

---

### Step 7: `Alumni or Currently Enrolled Students`
- **Notice from `Application Review` screenshot (`09-35-36`):**
  - Prompt: `Does the applicant have any relatives who currently attend, have attended or have graduated from Bishop Foley Catholic?` -> Radio (`Yes` / `No`)
  - `[Note: Separate edit-view screenshot for when 'Yes' is clicked was not captured; only the Y/N state from Application Review was captured. Future builders should model a repeatable Relative array: Full Name, Relationship, Status (Current/Alumni), Graduation Year.]`

---

### Step 8: `Student Personal Essay`
- **Prompt:** *"Is there anything else the applicant would like the admissions team to know as they consider your application?"*
- **Question Field:** `Why do you want to attend Bishop Foley Catholic High School?` (`<textarea>`, wide multi-line)
- **Inline E-Signature:**
  - Checkbox `Applicant Signature:`
  - Text `Name:`
  - Read-only `Date:` (auto-populated server/client date `MM/DD/YYYY`)
  - *(Note: Sidebar showed green `✔` even blank, indicating essay/signature here are optional unless applicant chooses to enter them.)*

---

### Step 9: `Teacher Recommendation and Transcript Request`
**Intro Copy:**
> *"Please provide a name and email address for each requested referral. Do not submit more than one email address for each referral document. **Disciplinary records should be submitted by an administrator at your student's current school.**"*  
> *"Our Online Application system will automatically notify each person listed of your request to be a referral. Once the referral form is complete and submitted back to the school, you will receive a notification email."*

- **4 Referral Blocks (3 Required `*` emails + 1 Optional):**
  1. **`Teacher Recommendation`:** `Referral Name` (optional) | `Referral Email *` (**Required**)
  2. **`Personal Recommendation`:** `Referral Name` (optional) | `Referral Email` (optional)
  3. **`Transcript Release`:** `Referral Name` (optional) | `Referral Email *` (**Required**)
  4. **`Discipline Record Form`:** `Referral Name` (optional) | `Referral Email *` (**Required**)
- **Sub-Form below Dashed Rule — `Records Request Form`:**
  - `Applicant Name: *` (Text, **Required**)
  - Legal release text: *"For the student named above, I authorize the release of school records, including an official transcript of all grades for the past two years, academic testing results, attendance and discipline records, and the opportunity for Bishop Foley Administration to speak with the student's current or previous school regarding the student."*
  - Waiver acknowledgement: *"By selecting 'Yes,' I acknowledge that I waive my right to read the confidential teacher recommendation and school report."*
  - Binding e-signature notice: *"By submitting this form electronically, selecting 'Yes,' and printing my name, I acknowledge that this serves as my electronic signature and becomes a binding authorization."*
  - `* Yes / No` Radio (**Required**)
  - `* [ ] Check here for Parent/Guardian Signature` + `Name:` text (**Required**) + auto `Date:` (`MM/DD/YYYY`)

---

### Step 10: `Document Upload`
**Intro Copy:**
> *"If you have any additional documentation relevant to your student's application that was **not** requested via email referral on the previous page, you may upload it here. You do not need to upload High School Placement Test scores as long as your student listed Bishop Foley Catholic as their first or second choice when they took the exam. The Admissions Office will attach your student's scores to their application once it is submitted."*  
> **Please note:** *"If you are uploading any documents, you must do so prior to submitting your application. You will be unable to come back and upload after the application has been submitted."*

- **4 Optional File Upload Inputs (`<input type="file">`):**
  1. `High School Placement Test Score — If you have not yet taken the HSPT, you can register here.` (`here` -> opens external HSPT registration URL `stsusers.com/stsusers/registration/static/detroit.php`)
  2. `Discipline Record Form` (gold underlined downloadable PDF link above file chooser)
  3. `Standardized Test Scores, if applicable`
  4. `Other Relevant Documents may include but not limited to; Accomodation Plan, Letters of Recommendation, and Certificates of Achievement.`

---

### Step 11: `Electronic Signature Page`
- **`Electronic Signature`:** *"The electronic signatures below and their related fields are treated by Bishop Foley High School like a physical handwritten signature on a paper form."*
- **`Agreements`:** *"My signature below affirms that all of the information contained in this application is correct, complete, and honestly presented. I understand that withholding or misrepresenting information in this application may jeopardize my child's admission."*
- **Inputs (Required):**
  - `[ ] Check for electronic signature` (**Required**)
  - `Name:` text box (**Required**)
  - `Date:` auto-populated (`MM/DD/YYYY`)

---

### Step 12: `Application Review` *(Summary, Validation Audit, PDF Export & Submission Gate)*
- **Dynamic Progress Counter Header:** *"You have filled out all 12 forms. `{completedCount}` of them are complete. `{missingCount}` of them are missing information."*
- **Action Row:**
  - `PDF / PRINT` icon button (generates printable/PDF snapshot of full application state)
  - `Enter the next form: {First Incomplete Form Link}` (e.g., `Applicant Information`)
- **Validation Table Rendering:**
  - Loops through every one of the **11 forms** (plus Instructions skipped), alternating `#FFFFFF` (`.alternatebg1`) and `#F1F9FF` (`.alternatebg2`) rows.
  - Missing/incomplete required fields highlight in bright pale yellow **`#FFFF99`** (`.highlight`) with bold red **`Required`** (`#FF0000`) inline so parents immediately see every missing item before clicking through the sidebar links to complete them.
  - Per Step 0 instructions, once all required forms show green `✔` (`missingCount === 0`), a **`Submit Application`** step/form appears to finalize submission.

---

## 6. External Integration: Archdiocese of Detroit HSPT Portal (`stsusers.com`)

Clicking `here` inside `Document Upload` navigates to `https://stsusers.com/stsusers/registration/static/detroit.php` (**Scholastic Testing Service — Measurement Evaluation**):
- **Header:** STS logo, `Administrators`, `Already Registered?`, `Help`.
- **General Notice & 5 Expandable Accordions:**
  - Policy overview (students permitted to take HSPT once; 8:00 AM test centers, arrive 15 min prior; registration closes 11:59 PM CST on close date).
  - Accordions: `Payment Options` | `Test Results` | `Whom to Contact` | `Test Accommodations` | `Frequently Asked Questions`
- **4-Step Registration Instructions:** `REGISTER` (choose date/location, click `Register Student`, pay credit/debit fee) -> `DESIGNATE` (choose up to 2 Archdiocese of Detroit high schools to receive test scores) -> `RECEIVE` (confirmation email & registration number) -> `TAKE` (bring registration number).
- **`Test Dates and Locations` Table:**
  - Columns: `Date` | `Location` | `Registration Opens` | `Registration Closes` | Actions (`Details` blue btn, `Register Student` orange btn)
  - Observed Schools Listed for `01/09/2027` (`12/06/2026` – `01/07/2027`):
    - Bishop Foley High School
    - Brother Rice High School
    - De La Salle Collegiate
    - Gabriel Richard Catholic HS (Riverview)
    - Marian High School
    - Mercy High School
    - Regina High School
    - St Mary Catholic Central High School (Monroe)
    - University Of Detroit Jesuit

---

## 7. Recommended System Architecture for Proprietary Rebuild *(Engineering Blueprint)*

When replacing FACTS SIS + Nelnet with our own custom admissions platform, structure the system around these clean, modular boundaries:

### 7.1 Suggested Core Data Model (PostgreSQL / Prisma / JSON Schema)
- **`parent_accounts`**: `id`, `email`, `username`, `password_hash`, `preferred_first_name`, `first_name`, `last_name`, `phones` (mobile/home/office JSONB), `language`, `timezone`, `address` (JSONB), `security_questions` (hashed array), `mfa_enabled`, `passkey_credentials`, `email_verified_at`.
- **`applications`**: `id`, `parent_account_id`, `school_term` (`2027-2028`), `grade_level` (`09`–`12`), `student_first_name`, `student_middle_name`, `student_last_name`, `student_suffix`, `student_dob`, `status` (`OPEN` | `SUBMITTED` | `UNDER_REVIEW` | `ACCEPTED` | `ENROLLED`), `submitted_at`, `created_at`.
- **`application_sections`**: `application_id`, `section_key` (the 11 form keys), `payload` (`JSONB` storing each step's typed data), `is_valid` (`boolean`), `missing_fields` (`text[]`), `updated_at`. *(Enables instant partial saves cleanly with `Save`, `< Save & Back`, `Save & Next >`, and zero-overhead `Application Review` rendering!)*
- **`application_referrals`**: `id`, `application_id`, `referral_type` (`TEACHER` | `PERSONAL` | `TRANSCRIPT` | `DISCIPLINE`), `referral_name`, `referral_email`, `invite_token`, `sent_at`, `completed_at`, `response_payload` (`JSONB`). *(Handles automatic notification emails + tracking checkmarks in `Admissions Progress Status`!)*
- **`application_documents`**: `id`, `application_id`, `doc_type` (`HSPT` | `DISCIPLINE` | `TEST_SCORES` | `OTHER`), `storage_key`, `filename`, `mime_type`, `size_bytes`, `uploaded_at`. *(Locked once `application.status !== 'OPEN'`, matching the live rule!)*
- **`admissions_checklist`**: `application_id`, `hspt_received`, `discipline_received`, `teacher_rec_received`, `transcripts_received`, `meeting_completed`, `enrollment_submitted`.

### 7.2 Reusable Key Capabilities Worth Building First
1. **Stateful Multi-Step Engine with Partial Save (`Save`, `< Save & Back`, `Save & Next >`)**: Never block saving incomplete drafts—save draft JSON freely, evaluate Zod/Valibot step schema only to toggle the sidebar `is_valid` flag (`!` vs `✔`) and highlight missing fields on `Application Review`. Only enforce 100% completion across all required steps at the final `Submit Application` gate.
2. **Automated Referral Dispatch Pipeline**: Saving Step 9 (after parent signs `Records Request Form`) queues tokenized single-use links to the teacher/counselor/administrator emails (idempotent re-send if email changes), automatically updating `Admissions Progress Status` when each recipient submits.
3. **Config-Driven Section Renderer**: Defining `Applicant Information`, `Primary/Secondary Residence`, `Current/Previous Schools`, `Siblings`, and `Recommendations` as declarative JSON/Zod form schemas lets other schools (e.g., Jiddah Islamic Schools customizations in Phase 2+) toggle fields (`Religious Affiliation`, `Extracurriculars` list, local districts/states, `HSPT` vs custom entrance exam) without rewriting form UI code.
