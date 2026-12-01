# Form field audit: contact, survey and careers forms to GoHighLevel

Read-only audit of the code on `main` at 63be886. Facts come from the code first; places where `docs/ghl-lead-setup.md` or `docs/17-conversion-architecture.md` disagree are listed at the end. No secret values appear here, only env var names.

Files read:

- `components/sections/ContactForm.tsx`, `SurveyLeadForm.tsx`, `CareersForm.tsx`, `SmsConsent.tsx` usage
- `functions/api/lead.ts`, `functions/api/careers.ts`
- `lib/forms/lead-server.ts`, `careers-server.ts`, `submit-lead.ts`, `submit-careers.ts`, `turnstile.ts`, `sms-consent.ts`, `survey-locations.ts`, `careers-options.ts`
- `lib/analytics/track.ts`, `lib/analytics/pii.ts`

## Shared behavior

### Endpoints and environment variable names

| Form | Component | Form type value | Endpoint | Function logic |
|---|---|---|---|---|
| Contact | `ContactForm.tsx` | `contact_request` | `POST /api/lead` (JSON) | `lib/forms/lead-server.ts` |
| Survey | `SurveyLeadForm.tsx` | `general_service` | `POST /api/lead` (JSON) | `lib/forms/lead-server.ts` |
| Careers | `CareersForm.tsx` | n/a (own endpoint) | `POST /api/careers` (multipart) | `lib/forms/careers-server.ts` |

Env names read by the functions: `GHL_PRIVATE_INTEGRATION_TOKEN`, `GHL_LOCATION_ID`, `TURNSTILE_SECRET_KEY`, `GHL_CAREERS_RESUME_FIELD_ID` (careers only), plus test hooks `GHL_API_BASE` and `TURNSTILE_VERIFY_URL`. Browser side: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.

### Turnstile on the client

Before any POST, each form awaits a Turnstile token (`getToken()` in `lib/forms/turnstile.ts`, about 10 seconds plus one reset and retry). No token means no request: a visible challenge waiting shows "Please complete the security check above, then press Send again."; any other failure shows the failed-send notice with the market phone number and logs one `turnstile: <stage>` console line.

### Common server checks (both functions)

Same-origin `Origin` header, content type, per-IP rate limit (5 per 10 minutes, in memory per isolate), body size, then validation. A filled honeypot gets a fake `{ok:true}` and nothing is sent. A submit under 2 seconds after first interaction gets `429 {ok:false, retry:true}`. A form older than 24 hours is invalid. Turnstile is verified server side after those cheap checks and before any GHL call (fails closed).

### Custom field keys written (union, bare keys, no `contact.` prefix)

Lead function (`GHL_CUSTOM_FIELD_KEYS`, `lead-server.ts:70`): `preferred_contact_method`, `sms_nonmarketing_consent`, `sms_marketing_consent`, `sms_consent_version`, `sms_consent_timestamp`, `market`, `source_page`, `service_requested`, `inquiry_message`, `service_location`.

Careers function (`careers-server.ts`): `preferred_contact_method`, `source_page`, `market`, `inquiry_message`, `employment_type`, `availability_days`, `availability_times`, `skills`, plus the resume upload field addressed by env `GHL_CAREERS_RESUME_FIELD_ID`.

Deduplicated list to check against the sub-account: `preferred_contact_method`, `sms_nonmarketing_consent`, `sms_marketing_consent`, `sms_consent_version`, `sms_consent_timestamp`, `market`, `source_page`, `service_requested`, `inquiry_message`, `service_location`, `employment_type`, `availability_days`, `availability_times`, `skills`, and the File Upload field whose id is in `GHL_CAREERS_RESUME_FIELD_ID`. GHL silently ignores a key that does not exist, so a missing field loses data without an error.

### SMS consent labels (version `sms-consent-v2`, `lib/forms/sms-consent.ts`)

- Non-marketing: "By checking this box, I consent to receive non-marketing text messages from The Sewer Pros about appointments, service updates, and account notifications. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out. Reply HELP for help."
- Marketing: "By checking this box, I consent to receive marketing text messages from The Sewer Pros about special offers, discounts, and promotions. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out. Reply HELP for help."

Both boxes are optional and unchecked by default. They are on the contact and survey forms only. The careers form has no SMS consent block.

### Source tracking (lead forms)

The client sends `sourcePath` (`window.location.pathname`, no query string). The server cleans it, requires it to start with `/`, and stores it in the `source_page` custom field and the note. Form type is captured as a tag (`form-contact` or `form-survey`). Referrer, UTM parameters and click ids are not captured anywhere. The standard GHL `source` field is set to "The Sewer Pros website" for leads and "The Sewer Pros website (careers)" for careers.

### Analytics and logging (PII check)

- Analytics events for forms (`trackFormStart`, `trackFormSubmitted`, `trackFormError`) carry only `form_type`, `market_id`, `service_id` and `location_id`. `lib/analytics/pii.ts` additionally rejects any parameter that is not on the allow list or that looks like an email, phone, street address or free text.
- Server logs hold only a request id, a step name and a numeric status (`log(JSON.stringify({requestId, step, status}))`). No name, phone, email, message, file name, token or consent value is logged.
- The browser console line from `turnstile.ts` carries only a stage name and a Cloudflare error code.
- Result: no PII found in analytics or logs.

---

## 1. Contact form (`ContactForm.tsx`, `contact_request`)

### Fields collected

| UI label | Input name | Type | Required | Client validation | Allowed values / default |
|---|---|---|---|---|---|
| Step 1: Choose a location | `market` (button group, state only) | buttons | Yes | must be chosen | `st-louis-mo`, `san-diego-ca`, `las-vegas-nv`. Prefilled from `?market=`, then from `localStorage` key `sp-contact-market`, or from the page's `defaultMarketId`. Never from IP. |
| Step 2: What do you need help with? | `issue` | select | Yes | must be chosen | `sewer-backup`, `slow-drains`, `svc-sewer-camera-inspection`, `prepurchase`, `svc-hydro-jetting`, `svc-sewer-cleaning`, `svc-sewer-line-locating`, `multi-unit`, `agent-inspector`, `other`. May be prefilled from `?service=` and the shortcut pills. |
| Follow-up (label varies by issue) | `followUp` | select or text | No | none | Select values per issue: `yes`/`no`/`not-sure` (sewer-backup, prepurchase); `home-purchase`/`current-issue`/`routine` (camera inspection); `recurring-blockage`/`maintenance` (hydro jetting); `excavation`/`construction`/`repair-planning`/`other` (locating). Free text for `slow-drains`, `multi-unit`, `agent-inspector`. No follow-up for `svc-sewer-cleaning` and `other`. |
| First name | `firstName` | text | Yes | non-empty | none |
| Phone | `phone` | tel | Yes | at least 10 digits | none |
| Property ZIP code | `zip` | text | Yes | `^\d{5}(-\d{4})?$` | none |
| Email | `email` | email | No | `^\S+@\S+\.\S+$` when filled | none |
| Preferred contact method | `contactMethod` | radio | Yes | must be chosen | `call`, `text`, `email` |
| Preferred appointment window | `appointmentWindow` | select | No | none | `earliest`, `weekday-morning`, `weekday-afternoon`, `flexible` |
| What is happening? | `message` | textarea | No | none (no `maxLength` on the element; server limit 2000) | none |
| Non-marketing SMS consent | `smsNonMarketingConsent` | checkbox | No | none | unchecked by default |
| Marketing SMS consent | `smsMarketingConsent` | checkbox | No | none | unchecked by default |
| Reference code (honeypot) | `sp_ref` | text, off-screen | n/a | must be empty | empty; filled means the browser sends nothing and shows the failed-send notice |
| (widget) | Turnstile container | n/a | token required | n/a | n/a |

There is no last-name field.

### Server payload (JSON to `/api/lead`)

Keys: `marketId`, `issue`, `followUp`, `firstName`, `lastName` (always `''`), `phone`, `email`, `zip`, `contactMethod`, `appointmentWindow`, `message`, `sourcePath`, `smsNonMarketingConsent`, `smsMarketingConsent`, `smsConsentVersion`, `formType`, `spRef`, `turnstileToken`, `formOpenedAt` (ms since the first interaction was stamped).

The server rejects unknown keys, non-strings, over-long strings and non-boolean consent values with a 400. Limits: `marketId` 40, `issue` 80, `followUp` 300, `firstName` 60, `lastName` 60, `phone` 30, `email` 120, `zip` 10, `contactMethod` 10, `appointmentWindow` 80, `message` 2000, `sourcePath` 200, `serviceLocation` 100, `propertyType` 40, `smsConsentVersion` 40, `formType` 40, `spRef` 200, `turnstileToken` 2100. Body at most 16 KB.

Normalization (`validateLead`, `clean`, `normalizePhone`): text fields have control characters removed, `<` and `>` replaced with spaces, runs of spaces collapsed and are trimmed. Phone becomes E.164: a leading `+` needs 8 to 15 digits; otherwise exactly 10 digits become `+1` plus the digits, or 11 digits starting with 1 become `+` plus the digits; anything else is invalid. Email is cleaned and checked against `^[^\s@]+@[^\s@]+\.[^\s@]+$` (not lowercased). ZIP is optional on the server but checked against the same pattern when present. `firstName`, a valid phone and a contact method of `call`, `text` or `email` are required. Market comes from `marketId` if it is one of the three ids, else from the page path in `sourcePath`, else `none`.

### GHL mapping

| Field | Where it lands |
|---|---|
| `firstName` | standard `firstName` |
| `lastName` | not sent (empty, key omitted) |
| `phone` | standard `phone` (E.164) |
| `email` | standard `email` (only when non-empty) |
| `issue` | custom `service_requested` as a display label from `ISSUE_LABELS`; also note line "Service requested" |
| `zip` | custom `service_location` (ZIP only on this form) and note line "ZIP code". Not written to standard `postalCode`. |
| `marketId` | custom `market` as a label (St. Louis, San Diego, Las Vegas, or `none`); tag `market-*`; note line "Market" |
| `contactMethod` | custom `preferred_contact_method` (Call, Text, Email); note |
| `message` | custom `inquiry_message`; note line "Additional information" |
| `sourcePath` | custom `source_page`; note |
| consent flags, version | custom `sms_*` fields (see Consent); note |
| `followUp` | note only, as the raw value (for example `home-purchase`, `yes`) under "Follow-up answer". The question text is not stored. |
| `appointmentWindow` | note only, as the raw value (for example `weekday-morning`) |
| `formType` | tag `form-contact` |
| `spRef`, `turnstileToken`, `formOpenedAt` | used for checks only, never stored |

### Name handling

Only a first name is collected. `firstName` is written, `lastName` is never written, so a contact created here has no last name.

### Consent

See the shared labels above. Written values: the strings `"true"` or `"false"` for each box, but only when at least one box is checked in that submission. In that case all four fields are written together: `sms_nonmarketing_consent`, `sms_marketing_consent`, `sms_consent_version` (for example `sms-consent-v2`) and `sms_consent_timestamp` (server-side UTC ISO time of receipt). If neither box is checked, none of the four fields is sent, so an earlier recorded consent is never overwritten and an unchecked submission leaves the GHL fields untouched (not "no", not "false", not empty-written). Every note still records both values (`true` or `false`), the version and `Received (UTC)`. Page source is in `source_page`.

### Service and location values

- Service: the display label, not the slug. Labels: Sewer backup or recurring blockage; Slow drains; Sewer Camera Inspection; Home-buyer sewer scope; Hydro Jetting; Sewer Cleaning; Sewer Line Locating; Rental or multifamily property; Agent or inspector coordination; Something else. An unmapped value falls back to the cleaned raw string.
- Location: the typed ZIP goes to `service_location`; the market name goes to `market`.
- Market selection values: `st-louis-mo` (St. Louis), `san-diego-ca` (San Diego), `las-vegas-nv` (Las Vegas).

### Tags

`website-lead`, `form-contact`, and `market-st-louis`, `market-san-diego` or `market-las-vegas` when a market is known. No marketing tag is ever added. See Duplicates for the remove-then-add behavior on the market tag.

### Duplicates and spam

Matching: `POST /contacts/upsert`, which follows the GHL location's "Allow Duplicate Contact" setting (the docs say phone-based matching; this is a GHL setting the code cannot see). On a repeat submission: `firstName`, `phone`, `source` and `lastName`/`email` (only if non-empty) are overwritten; custom fields `preferred_contact_method`, `market`, `source_page` are overwritten when non-empty; `service_requested`, `inquiry_message` and `service_location` are always written, even empty; consent fields change only when a box was checked. A new note is added every time. Tags `website-lead` and `form-*` are re-added (a no-op); the market tag is first removed with `DELETE /contacts/{id}/tags`, then re-added so the "Tag added" workflow fires again. Spam: honeypot, 2-second minimum, rate limit and Turnstile as listed in Shared behavior.

### Failure paths

| Case | User sees | Sent to GHL |
|---|---|---|
| No site key, widget error, script load failure or timeout | Failed-send notice with the market phone | Nothing (no request at all) |
| Visible challenge pending | "Please complete the security check above, then press Send again." | Nothing |
| Honeypot filled in browser | Failed-send notice | Nothing |
| Server: submit under 2 s | "That was quick, please press Send again." | Nothing |
| Server: Turnstile missing or failed (403), Turnstile error (502), validation (400), rate limit (429), origin (403), not configured (500) | Failed-send notice | Nothing |
| GHL upsert 4xx (other than 401, 403, 429) | Retried once without custom fields; consent kept in the note | Contact saved without custom fields |
| GHL upsert still failing | Failed-send notice (502) | Nothing |
| Note or tag call fails after the contact is saved | Success page (see gaps) | Contact and fields saved; note or tags may be missing |

---

## 2. Survey form (`SurveyLeadForm.tsx`, `general_service`)

A four-step pill form (service, location, property type, contact details) with a presets option from the page (`locationId`, `defaultServiceId`).

### Fields collected

| UI label | Input name | Type | Required | Validation | Allowed values / default |
|---|---|---|---|---|---|
| Service location? | `serviceLocation` | radio pills | Yes (without it the form returns to this step) | must resolve to a known location | Location ids: `loc-stl-st-louis-city`, `loc-stl-chesterfield`, `loc-stl-ballwin`, `loc-stl-florissant`, `loc-stl-st-charles`, `other-st-louis-mo`; `loc-sd-san-diego`, `loc-sd-mission-valley`, `loc-sd-carlsbad`, `loc-sd-chula-vista`, `loc-sd-escondido`, `loc-sd-oceanside`, `loc-sd-san-marcos`, `other-san-diego-ca`; `loc-lv-las-vegas`, `loc-lv-henderson`, `loc-lv-north-las-vegas`, `loc-lv-summerlin`, `other-las-vegas-nv`. Prefilled from the page's location. |
| What do you need? | `service` | radio pills | No (defaults to `not-sure`) | none | `svc-sewer-camera-inspection`, `svc-sewer-cleaning`, `svc-hydro-jetting`, `svc-sewer-cleaning-camera-inspection`, `svc-sewer-line-locating`, `svc-drain-cleaning`, `svc-pre-purchase-sewer-inspection`, `svc-recurring-sewer-backup-diagnosis`, `svc-preventative-sewer-maintenance`, or a "not sure" choice. Prefilled from `defaultServiceId` or the `sp:preselect-service` event. |
| What type of property is it? | `propertyType` | radio pills | No | none | `home`, `rental-multifamily` |
| Full name (required) | `name` | text | Yes | non-empty | none |
| Phone (required) | `phone` | tel | Yes | at least 10 digits | none |
| Email | `email` | email | No, but required when contact method is email | `^\S+@\S+\.\S+$` when filled | none |
| Preferred method of contact (required) | `contactMethod` | radio | Yes | must be chosen | `call`, `text`, `email` |
| Anything we should know? / What is happening? | `message` | textarea (3 rows) | No | none | label changes when "not sure" is chosen |
| Non-marketing / marketing SMS consent | `smsNonMarketingConsent`, `smsMarketingConsent` | checkboxes | No | none | unchecked by default |
| Reference code (honeypot) | `sp_ref` | text, off-screen | n/a | must be empty | empty |

There is no ZIP field and no appointment-window field on this form.

### Server payload

Same keys as the contact form, with: `issue` = the service id or `not-sure`; `followUp` = `''`; `firstName` and `lastName` from the split name; `zip` = `''`; `appointmentWindow` = `''`; extra keys `locationId` (the pill id), `serviceLocation` (the display label) and `propertyType` (only when chosen); `formType` = `general_service`. The server normalization is identical to the contact form.

### GHL mapping

| Field | Where it lands |
|---|---|
| name | standard `firstName` and `lastName` (see Name handling) |
| phone, email | standard `phone`, `email` (same rules as contact) |
| `issue` | custom `service_requested` as a label: Sewer Camera Inspection; Sewer Cleaning; Hydro Jetting; Cleaning & Camera Inspection; Sewer Line Locating; Drain Cleaning; Pre-Purchase Inspection; Recurring Backup Diagnosis; Preventative Maintenance; Not sure |
| `serviceLocation` label | custom `service_location` (for example "Escondido") and note "Service location" |
| market (derived from the chosen location) | custom `market`, tag `market-*`, note |
| `propertyType` | note only, as the raw value `home` or `rental-multifamily` |
| `locationId` | dropped by the server (allowed in the payload but never read; the id is not stored in GHL) |
| `message`, `contactMethod`, `sourcePath`, consent | same as contact form |
| `formType` | tag `form-survey` |

### Name handling

One Full name field. The client splits on whitespace: first token is `firstName`, the remaining tokens joined with a space are `lastName`. A single-word name leaves `lastName` empty, so it is not sent and any last name already on an existing contact stays. Mononyms and multi-word first names (for example "Mary Ann Smith") split as first "Mary", last "Ann Smith".

### Consent, tags, source tracking, duplicates, spam

Identical to the contact form (same server function, same component and constants). Tags: `website-lead`, `form-survey`, `market-*`.

### Service and location values

Service: the display label from `ISSUE_LABELS` (listed above). Location: the display label of the chosen pill (for example "Other San Diego area"), not the id. The market comes from the location's `marketId`, so there is no separate market question. Possible markets: St. Louis (`st-louis-mo`), San Diego (`san-diego-ca`), Las Vegas (`las-vegas-nv`).

### Failure paths

Same as the contact form. A missing location sends the visitor back to the location step before any validation.

---

## 3. Careers form (`CareersForm.tsx`, `POST /api/careers`)

### Fields collected

| UI label | Input name | Type | Required | Validation | Allowed values / default |
|---|---|---|---|---|---|
| Market you are applying for | `marketId` | select | Yes | must be chosen | `st-louis-mo`, `san-diego-ca`, `las-vegas-nv`. Prefilled from `?market=`, then an earlier manual choice. |
| Full name | `fullName` | text | Yes | non-empty | none |
| Phone | `phone` | tel | Yes | non-empty and checked by the server | none |
| Email | `email` | email | Yes | server requires `^[^\s@]+@[^\s@]+\.[^\s@]+$` | none |
| Preferred contact method | `contactMethod` | radio | Yes | `call` or `email` only | `call`, `email` (no Text) |
| Type of employment desired | `employmentType` | checkbox group | No | server drops unknown values | `Part Time`, `Full Time`, `Temp/Inter` |
| Available days | `availabilityDays` | checkbox group | No | same | `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday` |
| Available times | `availabilityTimes` | checkbox group | No | same | `Morning`, `Afternoon`, `Evening`, `Any` |
| Other skills or certifications | `skills` | textarea | No | `maxLength` 2000 | none |
| Anything you would like us to know | `message` | textarea | No | `maxLength` 2000 | none |
| Resume | `resume` | file | No | client: `.pdf` or `.docx`, not empty, at most 5 MB | none |
| Reference code (honeypot) | `sp_ref` | text, off-screen | n/a | must be empty | empty |
| (widget) | Turnstile token | n/a | required | n/a | n/a |

There is no SMS consent block, no ZIP and no service field.

### Server payload

Multipart keys: `marketId`, `fullName`, `phone`, `email`, `contactMethod`, `skills`, `message`, `employmentType` (repeated), `availabilityDays` (repeated), `availabilityTimes` (repeated), `resume` (file), `sourcePath`, `spRef`, `turnstileToken`, `formOpenedAt`. Unknown keys and duplicate single-value keys are rejected. Limits: `fullName` 120, `phone` 30, `email` 120, `contactMethod` 10, `skills` 2000, `message` 2000, `sourcePath` 200, `spRef` 200, `turnstileToken` 2100; multi-value entries 40 characters each, 12 entries at most per group. Body at most 5 MB plus 64 KB, and a `Content-Length` header is required.

Normalization: same `clean` and `normalizePhone` as leads; email is cleaned (not lowercased) and must match the pattern. Resume is checked again on the server: size, name extension and file signature (PDF magic bytes; DOCX zip with `[Content_Types].xml` and a `word/` entry). A file that fails the check rejects the whole application with a 400.

### GHL mapping

| Field | Where it lands |
|---|---|
| name | standard `firstName` / `lastName` (split on the first space; the rest, trimmed, is the last name) |
| phone, email | standard `phone`, `email` |
| `marketId` | custom `market` (label), tag `careers-*`, note |
| `contactMethod` | custom `preferred_contact_method` (Call or Email), note |
| `employmentType`, `availabilityDays`, `availabilityTimes` | custom `employment_type`, `availability_days`, `availability_times` as arrays (retried as comma-separated text if GHL refuses arrays), left out when empty; also in the note |
| `skills` | custom `skills` (left out when empty); note |
| `message` | custom `inquiry_message` (sent even when empty); note |
| `sourcePath` | custom `source_page`; note |
| resume | File Upload custom field via `POST /forms/upload-custom-files`, using env `GHL_CAREERS_RESUME_FIELD_ID`; the file is renamed `resume-<8 chars>.<ext>`; the note says attached, not sent, or could not be attached |
| `spRef`, `turnstileToken`, `formOpenedAt` | checks only |

Standard `source` is set to "The Sewer Pros website (careers)".

### Name handling

One Full name field, split on the first space (so "Mary Ann Smith" becomes first "Mary", last "Ann Smith"). A single word leaves `lastName` unsent.

### Consent

None. The form collects a phone number but shows no SMS consent boxes and writes no consent fields. It offers Call or Email only. The note and fields contain no consent record.

### Tags

`website-careers`, `form-careers`, and one of `careers-st-louis`, `careers-san-diego`, `careers-las-vegas`; `careers-resume-failed` is added when a resume was sent but could not be attached (including when `GHL_CAREERS_RESUME_FIELD_ID` is unset). No `market-*` tag is ever added.

### Source tracking

`source_page` and the note carry the page path. Referrer and UTM values are not captured.

### Duplicates and spam

Upsert by the location's duplicate setting, sending both phone and email. On a repeat application, name, phone, email, `source` and the non-empty custom fields are overwritten; `inquiry_message` is always overwritten. `website-careers` is removed and re-added so a workflow fires on every submission. The honeypot, 2-second minimum, rate limit and Turnstile behave as for leads.

### Failure paths

| Case | User sees | Sent to GHL |
|---|---|---|
| Turnstile failure or timeout (client) | Failed-send notice with the market phone | Nothing |
| Server validation, resume rejected, Turnstile failure | Failed-send notice | Nothing |
| Upsert 4xx | Retried with text fields, then with no custom fields | Contact saved with fewer fields |
| Resume upload fails or field id unset | Stays on page: "We received your application, but we could not attach your resume. Please call ..." | Contact, fields and note saved; `careers-resume-failed` tag added; reply `ok` with `partial: true` |
| Note or tag call fails (after one retry) | Failed-send notice (502) although the contact exists | Contact saved; note or tags may be missing |

---

## Gaps and recommended changes

1. **Follow-up and appointment window are stored as raw codes, in the note only.** A note shows "Follow-up answer: yes" with no question, and "weekday-morning". Map to display labels (and include the question text) before they reach the note, or add custom fields if the team wants to filter on them.
2. **ZIP is not written to the standard `postalCode`.** It only lands in the `service_location` custom field and the note. Consider `postalCode` on the contact form.
3. **Survey `propertyType` and `locationId`.** Property type is note-only; the location id is sent by the browser and dropped by the server. Add a `property_type` custom field if it should be filterable.
4. **Contact form has no last name.** Contacts from it have a first name only, and the survey and careers forms split free text. Consider a last-name field or a single Full name field with the same split everywhere.
5. **Careers collects a phone number with no SMS consent.** CLAUDE.md requires the two consent boxes on every lead form that collects a phone number. Either add the shared `SmsConsent` block to the careers form or record that careers is intentionally exempt (it offers Call and Email only).
6. **The lead function returns success even when the note or tags fail.** Only the upsert failure is surfaced. A failed tag call means the market workflow never fires and the visitor is told it worked. The careers function fails the request instead. Consider matching careers (retry once, then 502), or at least alerting on a `ghl-tags` or `ghl-note` status that is not 2xx.
7. **Client and server phone rules differ.** The client accepts any 10 or more digits; the server accepts only 10 digits, 11 starting with 1, or a `+` number of 8 to 15 digits. A 12-digit entry passes the client, gets a 400, and the visitor sees the generic failed-send notice. Align the client check.
8. **Server does not enforce what the client requires.** The server treats ZIP, market and (survey) email-when-method-is-email as optional. Direct posts can omit them. This is harmless for GHL but worth knowing when relying on those fields.
9. **No referrer or UTM capture.** Lead source beyond the page path and form type is unknown. Add `utm_source`, `utm_medium`, `utm_campaign` and `referrer` custom fields and capture them on first landing if attribution matters.
10. **`market` can be the literal string `none`.** Leads without a resolvable market write `none` to the custom field and get no market tag, so no market workflow fires.
11. **`inquiry_message` is shared** by the lead and careers functions and is always written (even empty), so a person who is both a lead and an applicant has the field overwritten by whichever form was used last.
12. **Source field is overwritten** on every upsert ("The Sewer Pros website" versus "... (careers)"), so it reflects only the latest form.
13. **Custom fields to verify in the GHL sub-account** (a missing one is silently ignored): the 14 keys listed under Shared behavior plus the resume File Upload field. `employment_type`, `availability_days` and `availability_times` must be Dropdown (multiple) with exactly the option labels in `lib/forms/careers-options.ts`; `preferred_contact_method` must be Text or a Radio whose labels are exactly Call, Text, Email. The token also needs the `forms.write` scope for resumes.

### Docs versus code

- `docs/ghl-lead-setup.md` says the contact form asks only "First name" and the survey "Full name"; this matches the code.
- `docs/ghl-lead-setup.md` lists only a subset of `ISSUE_LABELS`-style values and does not mention that follow-up and appointment-window values are stored as raw codes.
- `docs/ghl-lead-setup.md` (Fields) says careers "sends Call or Email only" and the lead function accepts all three; both match the code.
- `docs/ghl-lead-setup.md` lists the Turnstile secret as the only Turnstile variable; the browser also needs `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (updated in the earlier site-key change).
- `docs/17-conversion-architecture.md` section 126 describes the token check as a one-time read at submit; the code now waits up to about 10 seconds with one retry.
- Live-test notes in `docs/ghl-lead-setup.md` record `sms-consent-v1` and "seven fields"; the code now writes ten lead fields and the current version is `sms-consent-v2`.
