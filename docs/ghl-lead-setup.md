# GoHighLevel lead capture: setup and data flow

Status as of Oct 12, 2026: the function and the form wiring are built, tested against a mock GoHighLevel (GHL), and tested once against the real GHL account from a local run (results at the end). Nothing is deployed. The owner steps below are still to do.

## Data flow

```text
Lead form in the browser (ContactForm or SurveyLeadForm)
  -> POST /api/lead (same origin only)
  -> Cloudflare Pages Function  functions/api/lead.ts
       logic in lib/forms/lead-server.ts
       origin check, content-type check, per-IP rate limit, size limit
       validation, honeypot and time-to-submit checks
       Cloudflare Turnstile token check (siteverify), after the cheap spam checks
  -> GHL  POST /contacts/upsert        (create or update by phone or email)
  -> GHL  POST /contacts/{id}/tags     (adds tags; never overwrites tags)
  -> GHL  POST /contacts/{id}/notes    (free-text details)
  -> reply {"ok":true} or {"ok":false}  (nothing else)
Browser on success -> /contact/thank-you/ (the only page that fires the form-submit analytics event; no personal data in it)
```

The site stays a static export. `functions/` is deployed by Cloudflare Pages next to `out/`. The token never reaches browser code.

## GHL API facts (checked against HighLevel's developer docs on Oct 12, 2026)

| Item | Value |
|---|---|
| Base URL | `https://services.leadconnectorhq.com` |
| Auth | `Authorization: Bearer <Private Integration token>` |
| Version header | `Version: 2021-07-28`. **Confirmed against the live API** (upsert, tags, notes and the read calls all succeeded). The upsert page of the newer v3 docs lists `v3`; it was not needed. |
| Upsert | `POST /contacts/upsert`, body needs `locationId`; accepts `firstName`, `lastName`, `phone`, `email`, `source`, `customFields`, `tags`, `dnd`, `dndSettings`. Follows the location's "Allow Duplicate Contact" setting, so a repeat submission updates the existing contact. Response has `new`, `contact`, `traceId`. |
| Scope | `contacts.write` |
| Custom field items | `{ key: "<unique_key>", fieldValue: "..." }` with **no `contact.` prefix**. Confirmed against the live API: a key written `contact.<name>` is accepted (HTTP 201) but silently ignored; the bare key, the field id, and id plus key all store the value. GHL also silently ignores a key for a field that does not exist. |
| Tags | The upsert `tags` field overwrites every existing tag, so tags are added with `POST /contacts/{id}/tags` (body `{ "tags": [...] }`). The market tag (leads) or `website-careers` (careers) is first removed with `DELETE /contacts/{id}/tags` (same body shape), so "Tag added" fires again for a returning contact. A failed remove is logged and the add still runs. |
| Notes | `POST /contacts/{id}/notes` with `body`. |
| Rate limits | Documented for OAuth Marketplace apps: 100 requests per 10 seconds and 200,000 per day, counted per app per location. The docs do not state limits for Private Integration tokens (sandbox tokens have 25 per 10 seconds and 10,000 per day). Each lead uses 4 calls (upsert, note, remove tag, add tags). Check the `X-RateLimit-*` response headers on live responses. |
| Do Not Disturb | Not set. The docs describe `dnd` and `dndSettings` as a channel block, not a consent record, so consent is stored in custom fields. |

## Fields

Standard GHL contact fields: First Name, Last Name, Phone (E.164, for example +13145550123), Email (optional), Source ("The Sewer Pros website").

Custom fields. Create these in GHL (Settings, Custom Fields) as **Single Line** text fields, using these exact unique keys. (`preferred_contact_method` may be a Radio field if its options are exactly Call, Text and Email; this is how it exists in the account today.)

| Unique key | Value sent |
|---|---|
| `preferred_contact_method` | Call, Text or Email |
| `sms_nonmarketing_consent` | exactly `yes`, written only when that box was checked in the submission; never `no`, `false` or empty. Unchecked means the field is left out of the request, so an earlier `yes` is never overwritten. |
| `sms_marketing_consent` | same rule: `yes` only when checked |
| `sms_consent_version` | for example `sms-consent-v2` (careers: `sms-consent-v2-applicant`); written only when at least one box was checked |
| `sms_consent_timestamp` | UTC ISO 8601 time of receipt, set by the server; written only when at least one box was checked |
| `market` | St. Louis, San Diego, Las Vegas, or none |
| `source_page` | the page path, for example `/contact/` |
| `service_requested` | the service or issue chosen, as its label (for example Sewer Camera Inspection), not its id |
| `inquiry_message` | the visitor's message; written even when empty, so a repeat inquiry never shows the last message |
| `service_location` | readable: `ZIP 63101` for a ZIP, the city for a city, `City, ZIP 63101` for both; written even when empty (never a bare ZIP) |
| `preferred_appointment_window` | contact form only, as a readable label (Earliest available, Weekday morning, Weekday afternoon, Flexible); written even when empty. **Create this Single Line field in GHL.** The labels live in `lib/forms/form-rules.ts` next to the form options. |
| `utm_source`, `utm_medium`, `utm_campaign`, `referrer` | first-touch attribution captured in the browser session (`lib/forms/attribution.ts`); written only when present. Referrer is an external host and path only, with no query string. **Create these four Single Line fields in GHL** (GHL ignores a key that does not exist). Lead forms only, not careers. |

These three exist so the GHL notification email can merge them (a note cannot be merged into an email). In the email use `{{contact.service_requested}}`, `{{contact.inquiry_message}}`, `{{contact.service_location}}`, `{{contact.market}}` and `{{contact.preferred_contact_method}}`. The fields and the note are saved before the market tag is added, so the workflow always sees this submission's data.

**Repeat inquiries.** GHL fires "Tag added" only when a tag is newly added. The function therefore removes the market tag, then adds it again, on every submission. Only the market tag is removed (never `website-lead` or `form-*`). In GHL, Settings, Business Profile: turn "Allow Duplicate Contact" off and match on Phone, so a repeat inquiry updates the same contact.

`preferred_contact_method` is a Radio field in the account today; the values sent (Call, Text, Email) must match its option labels exactly. The careers form sends Call or Email only.

Consent state rule (a records-keeping choice, not legal advice): the four consent fields are written together, and only when the visitor checked at least one box in that submission. A later submission with both boxes unchecked therefore never overwrites an earlier `true` and never leaves an old timestamp next to `false` flags. Declining a box on a later form is not a withdrawal; a withdrawal (a STOP reply or a request) is handled in GHL. Every note still records that submission's own choices (both values, true or false), the consent version and the UTC time of receipt, so the full history stays in the notes. The owner should confirm this rule with whoever advises on SMS consent.

GHL does not refuse a custom field that is missing or misnamed: it returns success and stores nothing. Because the field alone is therefore not proof, **every note repeats the consent record** (both values, version, UTC time). If GHL ever does reject the custom fields with a 4xx, the function retries the upsert without them. Create the fields before launch so the data lands in the fields.

Tags added to every lead: `website-lead`, the form type (`form-contact` or `form-survey`) and the market (`market-st-louis`, `market-san-diego`, `market-las-vegas`; none when the lead has no market). No marketing tag is ever added.

Note (plain text): additional information, service requested, follow-up answer, service location, property type, ZIP, appointment window, preferred contact, source page and market.

Two form facts to know:
- Neither form has a separate Last Name field (the contact form asks First name; the survey form asks Full name, which is split on the first space). The function requires First Name and Phone and accepts Last Name when present. To make Last Name required, add a field to the contact form.
- The forms offer Email as a third preferred contact method (Call, Text, Email), so the function accepts all three.

## Spam protection

A honeypot field, a 2 second minimum time-to-submit and a per-IP limit (5 per 10 minutes, kept in memory per Cloudflare isolate, so it limits bursts but is not a hard global cap). Three spam paths, none of which may lose a real visitor's lead:

* **Direct post with the honeypot filled:** the same success reply as a person (HTTP 200, `{"ok":true}`) and nothing is sent to GHL; the log records only `bot-dropped` and a status. This is checked before the timer, so a bot never sees the retry reply.
* **Honeypot filled in the browser:** the form sends no request and does not go to the thank-you page. It shows the same notice as a failed send ("We could not send your request. Please try again, or call" plus the market phone number). The notice does not say spam or bot. A real visitor whose browser autofilled the hidden field is therefore told the truth and given the number to call.
* **Submit faster than 2 seconds:** the function sends nothing to GHL and replies HTTP 429 with `{"ok":false,"retry":true}` (a plain rate-limit 429 has no `retry`). Both forms then show "That was quick, please press Send again." and stay filled; pressing Send again succeeds once 2 seconds have passed since the visitor first touched the form. The log records only `too-fast` and 429.

The timer starts at the **first interaction** with the form (pointer down, key press or input, including autofill), not at page load, so reading the page first does not count. If a form is somehow submitted with no recorded interaction, the time of the submit is used and the visitor gets the retry notice once.

 The honeypot input is named `sp_ref` (label "Reference code", payload key `spRef`). The name is deliberately neutral so browsers and password managers do not autofill it; it is not a website, url, company, address, phone, email or name variant. It carries `autocomplete="off"`, `tabindex="-1"`, `data-lpignore="true"`, `data-1p-ignore="true"`, sits in a wrapper with `aria-hidden="true"`, and is positioned off-screen (absolute, far left, zero size, overflow hidden) rather than `display:none`, which some bots skip. A Cloudflare rate limiting rule on `/api/lead` is still an optional follow-up.

### Cloudflare Turnstile

Both lead forms (`ContactForm`, `SurveyLeadForm`) carry a Turnstile widget (`lib/forms/turnstile.ts`). The **site key** is public and comes from the build-time variable `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (inlined into the static export, so changing it needs a rebuild; unset means no widget and the forms show the call-us notice). It must be created in the same Cloudflare account as the secret. The **secret key** is the server variable `TURNSTILE_SECRET_KEY` (see the table below), never in client code.

* The Turnstile script is loaded on the visitor's first interaction with a form, not on page load. The widget is `interaction-only`, so it stays invisible unless Cloudflare asks for a challenge.
* The token goes to the function as `turnstileToken`. After the honeypot and timer checks, the function posts the secret, the token and the visitor ip to Cloudflare's siteverify endpoint. A refused token returns 403 `{"ok":false}`, a missing token 403, a Cloudflare outage 502; nothing reaches GHL in any of these cases. The log records only `turnstile-failed`, `turnstile-missing` or `turnstile-error` and a status. The token is never stored or sent to GHL.
* **Fails closed:** with no `TURNSTILE_SECRET_KEY` set, the function refuses every lead (500, `not-configured`). Set it in Cloudflare Pages before deploying.
* If the visitor presses Send before the token has arrived, the form says "One moment, please press Send again." and sends nothing. If the script is blocked (for example by an ad blocker) or the challenge errors, the form shows the failed-send notice with the market phone number.
* Tokens are single use. The widget is reset after each send that reached the server; after a "That was quick" retry reply the same token is reused because it was not consumed.
* **Allowed hostnames:** a Turnstile site key only works on the hostnames listed for it in the Cloudflare dashboard (Turnstile, the widget, Hostname management). Add `www.thesewerpros.com`, `thesewerpros.com` and the Pages `*.pages.dev` hostname you test on. On an unlisted host (including `localhost`) the widget errors with code 110200 and the form shows the failed-send notice. For local testing Cloudflare's published test keys can be used instead (a site key and secret that always pass); never ship them.

## Per-market routing

Every lead goes to the single location in `GHL_LOCATION_ID`. The market is a custom field and a tag only. `LEAD_ROUTING` in `lib/forms/lead-server.ts` is a clearly marked placeholder where per-market routing can be added once the owner decides.

## Environment variables

Names only; never put values in the repo, in chat or behind a `NEXT_PUBLIC_` prefix.

| Name | Where |
|---|---|
| `GHL_PRIVATE_INTEGRATION_TOKEN` | `.dev.vars` locally (gitignored); encrypted variable in Cloudflare Pages |
| `GHL_LOCATION_ID` | same |
| `TURNSTILE_SECRET_KEY` | `.dev.vars` and `.env.local` locally (both gitignored); Cloudflare Pages as a **Secret** (encrypted) |
| `GHL_API_BASE`, `TURNSTILE_VERIFY_URL` | test hooks only; leave unset in production |

## What the owner must do

In GHL:
1. Create a Private Integration token with the `contacts.write` scope (add `locations/customFields.readonly` only if the function is later changed to look up field ids). Production account, not a sandbox.
2. Create the custom fields above, as Single Line text (`inquiry_message` as Multi Line; `preferred_contact_method` may be Radio).
3. Check Settings, Business Profile: "Allow Duplicate Contact" and its match order (phone or email) decide how repeat submissions merge.
4. Rotate the token every 90 days (GHL recommendation) and update it in Cloudflare.

In Cloudflare Pages:
1. Project, Settings, Variables and Secrets: add `GHL_PRIVATE_INTEGRATION_TOKEN` (secret), `TURNSTILE_SECRET_KEY` (secret) and `GHL_LOCATION_ID` for Production, and for Preview if previews should send leads.
2. Deploy. Pages picks up `functions/` automatically from the repo root; no build setting changes.
3. After the first deploy, make one test submission with a fake name and a phone you control (do not use a real customer number), confirm the contact, tags, note and custom fields in GHL, then delete the test contact.
4. Optional: add Turnstile and a Cloudflare rate limiting rule on `/api/lead`.

## Testing

The mock suite: `node scripts/test-lead-function.mjs` runs the real function under `wrangler pages dev` in a temporary folder with fake credentials and a mock GHL on localhost. It checks validation, honeypot and timer rejection, rate limiting, origin and content-type checks, the exact payloads sent to GHL, the field mapping, the custom-field fallback, and that no token, location id, phone number or name appears in logs or replies.

## Live test, Oct 12, 2026 (local function against the real GHL account)

Run with `wrangler pages dev` and the real `.dev.vars`, through the real contact form, with the name "Test Website Lead" and a test phone number the owner controls. No SMS or email was sent, and no contact was deleted.

* Two identical submissions (non-marketing box checked, marketing unchecked, Text, "Test submission, delete me") produced **one contact**: the phone-based upsert de-duplicated. Each submission added its own note and the tags were not duplicated.
* Version header `2021-07-28`: worked. Upsert, tags and notes returned 201. The token also had read access (contact lookup, contact read, custom field list).
* Tags on the contact: exactly `website-lead`, `form-contact`, `market-las-vegas`. No marketing tag.
* First pass: the custom fields were **not stored**, because the key was sent as `contact.<name>` (accepted but ignored). Variants tested against the live API: `id` plus `fieldValue` stored; `key` with the `contact.` prefix did not; bare `key` stored; `id` plus `key` stored; deprecated `field_value` with `id` stored. The function now sends the bare key (no extra read scope needed).
* After the fix, one more submission stored all seven fields with these values: `preferred_contact_method` = Text, `sms_nonmarketing_consent` = true, `sms_marketing_consent` = false, `sms_consent_version` = sms-consent-v1, `sms_consent_timestamp` = a UTC ISO time, `market` = Las Vegas, `source_page` = /contact/.
* Function logs held only request ids and status codes: no token, location id, name, phone number or message text.
* The Do Not Disturb setting was not touched (the contact shows no DND flag set).

### Branch tests, same contact, one submission each

| Step | Submission | GHL calls | Result on the contact |
|---|---|---|---|
| a (before the consent rule) | Contact form, no boxes, Call | upsert 201, tags 201, note 201 | The earlier `sms_nonmarketing_consent` = true was **overwritten with false**, and `sms_consent_timestamp` stayed at the older time while the new note carried a newer time (stale). This is what the consent state rule above fixes. |
| b | Survey form, both boxes, Email | upsert 201, tags 201, note 201 | Tag `form-survey` added. Both consent fields true, version `sms-consent-v1`, new timestamp, preferred contact Email. No marketing tag. |
| a again (after the rule) | Contact form, no boxes, Call | upsert 201, tags 201, note 201 | Both consent fields stayed true, the version and the step b timestamp were unchanged, only the non-consent fields (Call, source page) changed. The new note recorded false and false, the version and its own UTC time. |
| c | Honeypot filled | none | The browser sent no request. A direct POST with the honeypot filled got HTTP 200 `{"ok":true}`, the log showed only `bot-dropped`, and the contact, tags, fields and notes did not change. |

Observations: tags only accumulate (the contact now holds both `form-contact` and `form-survey`, one per form used). The survey form splits "Full name" on the first space, so the same person submitted through it is saved as first name "Test" and last name "Website Lead" until another submission rewrites it. Function logs again held only request ids and statuses.

Cleanup for the owner: the test contact "Test Website Lead" and its notes are still in GHL. Delete them by hand.

## Careers applications (DEC-160)

The careers form (`/careers/`) posts to a separate function, `POST /api/careers` (`functions/api/careers.ts`, logic in `lib/forms/careers-server.ts`). It uses the same `GHL_PRIVATE_INTEGRATION_TOKEN`, `GHL_LOCATION_ID` and `TURNSTILE_SECRET_KEY`, plus one more server variable, `GHL_CAREERS_RESUME_FIELD_ID` (the id of a File Upload custom field on contacts; never put its value in the repo or in chat).

- **Scope.** Attaching the resume calls `POST /forms/upload-custom-files`, which needs the `forms.write` scope on the Private Integration token, in addition to `contacts.write`. Without it (or without the field id) the contact, tags and note are still saved, the contact gets `careers-resume-failed`, and the visitor is asked to call.
- **Tags.** `website-careers`, `form-careers` and one of `careers-st-louis`, `careers-san-diego`, `careers-las-vegas`. Never `market-*`. All map to `info@thesewerpros.com` (docs/lead-routing.md section 3A).
- **Custom fields written.** `preferred_contact_method`, `source_page`, `market` (the market label the applicant chose) and `inquiry_message` (the applicant's message), all from the list above, plus the resume File Upload field. Four more fields carry the applicant's choices (table below); the note repeats the same values for the record. Order: upsert, resume attach, note, remove `website-careers`, add the tags, so the notification email sees the data and the resume.
- **Files.** PDF and DOCX, one file, 5 MB.
- **Careers-only custom fields** (bare keys; the form shows them as optional checkbox groups, and the option labels are the stored values; the lists live in `lib/forms/careers-options.ts` and are pinned by `scripts/verify-lead-routing.mjs`):

| Bare key | GHL type | Allowed values | Email merge field |
|---|---|---|---|
| `employment_type` | Dropdown (multiple) | `Part Time`, `Full Time`, `Temp/Inter` | `{{contact.employment_type}}` |
| `availability_days` | Dropdown (multiple) | `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday` | `{{contact.availability_days}}` |
| `availability_times` | Dropdown (multiple) | `Morning`, `Afternoon`, `Evening`, `Any` | `{{contact.availability_times}}` |
| `skills` | Multi line text | free text, up to 2000 characters, trimmed | `{{contact.skills}}` |

  The three dropdowns are sent as arrays of strings. Unknown values are dropped (never a reason to refuse an application), and a field with no value is left out of the request entirely. If GHL refuses the arrays with a 4xx, the function retries once with comma-separated text, then without custom fields (the note still carries every answer). The earlier single "Type of employment" menu and the free-text availability box were replaced by these groups.

## SMS consent version history

* `sms-consent-v1` (2026-10-12): named the wrong sender. Retired; contacts captured under it keep this id.
* `sms-consent-v2` (2026-11-22): names The Sewer Pros (DEC-161). Only the company name changed.


## Form fixes, Dec 1, 2026 (consent gate, tags, names, careers consent)

* **Consent gate.** The SMS acknowledgement workflow can test `sms_nonmarketing_consent` "is not empty" (or equals `yes`): the field exists only after a checked box. The same helper (`consentFieldValues` in `lib/forms/form-rules.ts`) is used by the lead and careers functions.
* **Careers SMS consent.** The careers form now shows the same two optional, unchecked boxes. The marketing sentence is the v2 sentence. The non-marketing sentence is applicant-specific ("about my application"), version id `sms-consent-v2-applicant` (`SMS_CONSENT_APPLICANT` in `lib/forms/sms-consent.ts`). TCPA copy pending PENDING-019. Owner review of that sentence is required before merge. The careers notification can show `sms_nonmarketing_consent` and `sms_marketing_consent` (`yes` or empty), `sms_consent_version` and `sms_consent_timestamp`.
* **Names.** One name box. The function splits on the first space into first and last name (one word stays the first name), so `{{contact.first_name}}` is the first name only.
* **postalCode.** A valid ZIP is also sent to the standard postal code property.
* **Acknowledgement trigger.** The acknowledgement workflows fire when `form-contact` is ADDED. The function only ever adds it (it removes and re-adds only the `market-*` tag, so the market notification fires every time). Re-adding a tag the contact already has does not fire a tag-added trigger, so a repeat inquiry from the same contact does not send a second acknowledgement. This is intended. Survey leads get `form-survey`, not `form-contact`, so they do not trigger the acknowledgements.
* **Incomplete leads are detectable.** Note and tag calls are retried once. If a call still fails: a structured error line is logged with `"level":"error"`, `"marker":"lead-incomplete"`, the request id and step (`ghl-tags-failed` or `ghl-note-failed`), no personal data; the success log step becomes `ok-incomplete`; and an "ATTENTION" note is added to the contact listing the missing tags. For a brand-new contact whose tags failed, one fallback upsert with the tags is tried (safe because it has no other tags). The visitor still sees success because the contact was saved.
