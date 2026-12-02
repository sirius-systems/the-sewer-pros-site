import type { ReactNode } from "react";
import {
  Section,
  ButtonLink,
  buttonClasses,
  type SectionSurface,
} from "@/components/ui";
import { PRIMARY_CTA } from "@/components/layout/cta";
import { TrackedLink } from "@/components/tracking/TrackedLink";
import { cn } from "@/lib/utils/cn";
import type { CardImage } from "@/types";

/**
 * Conversion section.
 *
 * Governed by docs/18-design-system.md §62, §89, §106, §155 and
 * Appendix A ("Conversion"); docs/17-conversion-architecture.md;
 * docs/01-business-brand-foundation.md §34.
 *
 * Appendix A names three shapes, and they are not interchangeable:
 *
 *   band  — thin, high-contrast strip with a single CTA, used mid-page
 *           AFTER a relevant argument has been made
 *   panel — the strongest visual treatment on the page, for the FINAL
 *           conversion moment. At most one per page.
 *   split — CTA beside supporting proof, when social proof should
 *           reinforce the ask directly
 *
 * 18 §62: "Avoid making every CTA visually identical." §108 adds that
 * the strongest treatment belongs at the final conversion moment rather
 * than repeated throughout, and Appendix B checks for "a CTA appearing
 * after every section rather than at moments of rising intent."
 *
 * ---------------------------------------------------------------------------
 * WHAT THIS WILL NOT DO
 * ---------------------------------------------------------------------------
 * No countdown, no "call now" urgency, no discount or coupon slot.
 * 18 §89 rules out urgency visuals, §145 keeps promotions out of the
 * core design system, and 01 §34 and 17 forbid manufactured pressure.
 * The label defaults to the single global CTA constant so wording stays
 * consistent — 18 §155 lists inconsistent CTA rendering as a failure.
 *
 * `proof` is a slot, not a source of claims. Pass only verified
 * material; there is no review data in this project (01 §35, §77).
 */
export type CtaVariant = "band" | "panel" | "split";

export interface CtaSectionProps {
  variant?: CtaVariant;
  id?: string;
  /**
   * Short line above the title.
   *
   * ⚠ GREEN ONLY ON A LIGHT GROUND. `--accent` measures 2.61:1 on
   * `--brand` and about 1.4:1 over a scrimmed photograph, so on either
   * dark ground it renders white instead. See the render.
   */
  eyebrow?: string;
  title: string;
  /** ⚠ `ReactNode` - see `CtaContent`. Existing string callers are unaffected. */
  body?: ReactNode;
  /**
   * The section's own button.
   *
   * ⚠ PASS `null` TO OMIT IT. That is not the same as leaving it
   * undefined, which falls back to the global `PRIMARY_CTA`. `split`
   * puts a lead form in the `proof` slot, and the form carries its own
   * submit button — a second action beside it, pointing at `/contact/`
   * while a contact form is already on screen, is a competing ask
   * rather than a stronger one (18 §62, §106).
   */
  action?: { href: string; label: string } | null;
  secondaryAction?: { href: string; label: string };
  /**
   * Verified supporting content, e.g. a lead form. Any variant that
   * supplies this renders the two-column layout below; `band` has no
   * established case for it and is untested here.
   */
  proof?: ReactNode;
  /**
   * Market phone number, rendered beside the CTA.
   *
   * ⚠ ONLY MARKET-SCOPED TEMPLATES MAY PASS THIS.
   *
   * The business publishes two numbers on separate market sites with
   * different hours (DEC-070, DEC-071), and 01 §20 forbids copying one
   * market's facts onto another market's page. A template that does not
   * know its market must omit this prop and let the CTA route to
   * `/contact/`, which lists both markets separately — the same reason
   * `SiteHeader` shows "Call" rather than a number (PENDING-017).
   *
   * The reference composition displays a phone prominently in every
   * final CTA banner. That is not portable here, and this prop is the
   * narrowed version of it.
   */
  phone?: { label: string; href: string };
  /**
   * Full-bleed artwork behind the whole section.
   *
   * ⚠ IT OVERRIDES THE VARIANT'S SURFACE, because the image is the
   * surface. `Section` handles that and turns section text white; what
   * this component owns is everything inside that sets its own colour.
   *
   * ⚠⚠ IT ALSO CHANGES THE BUTTON, AND THAT IS NOT COSMETIC. `band`
   * and `split` use the green `primary` button, which is right on a
   * light surface and wrong here: green against a scrimmed photograph
   * is around 1.1:1 for the control's own boundary, against the 3:1
   * that boundary needs to be identifiable. With an image the button
   * drops to the light `secondary` fill, which is the same trade
   * `panel` already makes on the brand surface.
   *
   * ⚠ ANY `proof` PASSED ALONGSIDE THIS MUST BRING ITS OWN OPAQUE
   * SURFACE. The lead form's inputs, labels and focus rings are built
   * for a light background (`components/ui/Field.tsx`); floating them
   * on a photograph would mean restyling every control. The homepage
   * hero already wraps the same form in a card for exactly this
   * reason, and the final CTA does the same.
   */
  backgroundImage?: CardImage;
  /**
   * Keeps the green primary button on an image ground.
   *
   * ⚠⚠ THIS OVERRIDES A MEASURED DECISION, AND IT ONLY BECOMES SAFE
   * BECAUSE OF THE RING. Read `backgroundImage` above first: green
   * measures 1.15:1 against the worst ground a scrimmed photograph can
   * present, against the 3:1 a control's own boundary needs, which is
   * why an image normally drops the button to the light `secondary`
   * fill.
   *
   * `accent` restores the green AND adds a white ring, which is what
   * supplies the boundary the fill cannot: the ring measures 4.74:1
   * against that worst ground and 5.45:1 against the green, and the
   * white label on green is 5.45:1. All three clear their floors.
   *
   * ⚠ DO NOT PASS THIS WITHOUT THE RING STILL BEING THERE. Removing it
   * leaves a green button that is, on some frames, invisible as a
   * control. Owner direction, 2026-09-07.
   *
   * Defaults to `surface`, so every existing caller is unchanged.
   */
  primaryOnImage?: "surface" | "accent";
  /**
   * How the phone number renders.
   *
   *   text    "Prefer to talk now? {number}" as a sentence. The
   *           default, and what every other market page shows.
   *   button  a filled action in the button row, labelled
   *           "Call {number}". Green, and ringed in white on a dark
   *           ground - see the render for the measurements that make
   *           that safe.
   *
   * ⚠ `button` SUPPRESSES THE SENTENCE rather than showing both. Two
   * phone affordances in one CTA is a second ask, not a stronger one
   * (18 §62, §106).
   */
  phoneVariant?: "text" | "button";
  /**
   * Small print beneath the actions.
   *
   * ⚠ IT IS NOT FINE PRINT AND MUST NOT BE STYLED AS ANY. St. Louis
   * uses it for scheduling limits - weekday hours, same-day hedged,
   * and no weekend/24-7/emergency service - which DEC-088 requires be
   * stated at the same weight as the availability claim itself, never
   * demoted to a footnote or an asterisk. It renders at `text-sm` in
   * the same opaque white as the body.
   */
  note?: ReactNode;
  /**
   * Overrides the surface a band/split sits on when no image is set.
   * Default is the variant's own (`muted` for band, `brand` for panel),
   * so existing callers are unchanged. Use it to contrast with an
   * adjacent muted section.
   */
  surface?: SectionSurface;
  className?: string;
}

export function CtaSection({
  variant = "band",
  id = "cta",
  eyebrow,
  title,
  body,
  action = PRIMARY_CTA,
  secondaryAction,
  proof,
  phone,
  backgroundImage,
  primaryOnImage = "surface",
  phoneVariant = "text",
  note,
  surface,
  className,
}: CtaSectionProps) {
  const isPanel = variant === "panel";
  /*
    Both states put light text on a dark ground, so they share most
    treatments. They are NOT the same for opacity — see the body below.
  */
  const onDark = isPanel || backgroundImage !== undefined;
  /*
    The green button survives an image ONLY with its ring. See
    `primaryOnImage`. `panel` is excluded deliberately: its ground is
    brand navy, where the existing light fill is already correct and no
    owner decision asked for green.
  */
  const greenOnImage =
    primaryOnImage === "accent" && backgroundImage !== undefined;
  const phoneAsButton = phoneVariant === "button" && phone !== undefined;

  const content = (
    <div className={cn(proof !== undefined && "lg:col-span-7")}>
      {eyebrow !== undefined && (
        /*
          ⚠ WHITE ON A DARK GROUND, GREEN ON A LIGHT ONE. `--accent` is
          2.61:1 on `--brand` and about 1.4:1 over a scrimmed
          photograph; neither is close to the 4.5:1 caption text needs.
          On `muted` or `default` it measures 5.3:1 and reads as the
          accent it is.
        */
        <p
          className={cn(
            "text-caption font-semibold tracking-wide uppercase",
            onDark ? "text-white" : "text-accent",
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={cn(
          "font-semibold tracking-tight text-balance",
          eyebrow !== undefined && "mt-2",
          isPanel ? "text-h1" : "text-h2",
        )}
      >
        {title}
      </h2>

      {body !== undefined && (
        /*
          ⚠ A `div`, NOT A `p`. `body` is `ReactNode` now and the home
          page passes two paragraphs and a list through it; a `<p>`
          cannot legally contain either, and the browser would close it
          early and take the nesting apart. The typography that was on
          the `p` is unchanged.
        */
        <div
          className={cn(
            "mt-4 max-w-[var(--container-reading)] text-body-lg",
            /*
              ⚠ OPAQUE WHITE OVER AN IMAGE, DIMMED ONLY ON `panel`.

              `panel` sits on brand navy, which is dark enough that
              white at 80% still measures about 11:1. A scrimmed
              photograph is not: the scrim is sized so OPAQUE white
              clears 4.5:1 by 0.26, and dimming to 80% drops the worst
              case to 3.71:1, which fails. There is no margin here to
              spend on an opacity.
            */
            backgroundImage !== undefined
              ? "text-white"
              : isPanel
                ? "opacity-80"
                : "text-muted-foreground",
            /*
              ⚠ INLINE LINKS GO WHITE ON A DARK GROUND. The site's link
              colour is `--accent-secondary`, tuned for a light
              surface; over this scrim it measures close to 1.2:1 and
              is effectively invisible. The underline carries the
              affordance instead of the hue.

              `[&>*+*]:mt-4` gives the multi-block case its own
              vertical rhythm: a `body` can now be two paragraphs and a
              list, and without this they would run together. It is the
              same spacing rule `Hero` already uses for its own
              `ReactNode` intro.
            */
            "[&>*+*]:mt-4",
            onDark
              ? "[&_a]:font-medium [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4"
              : "[&_a]:text-accent-secondary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
          )}
        >
          {body}
        </div>
      )}

      {/*
        The whole row disappears when there is neither an action nor a
        secondary one, rather than leaving an empty flex box holding
        32px of top margin above nothing.
      */}
      {(action !== null || secondaryAction !== undefined || phoneAsButton) && (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {/*
            See `backgroundImage` for why a dark ground normally forces
            `secondary`, and `primaryOnImage` for the one case that
            opts back into green - the ring below is what makes that
            legal rather than merely possible.
          */}
          {action !== null && (
            <TrackedLink
              href={action.href}
              event="cta_click"
              ctaLocation="final_cta"
              className={buttonClasses(
                greenOnImage ? "primary" : onDark ? "secondary" : "primary",
                cn(greenOnImage && "ring-2 ring-white"),
              )}
            >
              {action.label}
            </TrackedLink>
          )}

          {phoneAsButton && phone !== undefined && (
            /*
              A plain `<a>`, not `ButtonLink`: that renders `next/link`,
              which is for routes, and `tel:` is not one. It wears the
              button classes so appearance still comes from one place
              (18 §46), and `min-h-11` in that base keeps it a 44px
              touch target (18 §48).

              ⚠⚠ GREEN ON A DARK GROUND, WITH NO BOUNDARY TREATMENT.
              OWNER DECISION, 2026-09-07, AND IT IS RECORDED HERE RATHER
              THAN ARGUED WITH.

              This component otherwise refuses green on a dark surface,
              and the reason is measured: the green fill is 1.15:1
              against the worst ground a scrimmed photograph can
              present, and 2.61:1 on brand navy, against the 3:1 that a
              control's own BOUNDARY needs to be identifiable
              (WCAG 1.4.11). A white ring was proposed and measured at
              4.74:1, and the owner asked for the button without it.

              What that costs and what it does not: the button's EDGE
              may be hard to distinguish from a light patch of the
              photograph behind it. The LABEL is unaffected - white on
              this green is 5.45:1, well clear of the 4.5:1 text needs -
              so the action is readable; it is the control's outline
              that is not guaranteed.

              The concern was raised, the decision is the owner's to
              make, and this note exists so the basis is visible if it
              is ever questioned. Restoring the boundary is one class:
              `ring-2 ring-white` on a dark ground.

              On a LIGHT ground the fill measures 5.07:1 on its own and
              none of the above applies.
            */
            <a href={phone.href} className={buttonClasses("primary")}>
              Call {phone.label}
            </a>
          )}
          {secondaryAction !== undefined && (
            <ButtonLink
              href={secondaryAction.href}
              variant="tertiary"
              /*
              `tertiary` is `--accent-secondary`, tuned for a light
              surface. Over a scrimmed photograph it is close to
              invisible, so the link goes white and keeps its
              underline.
            */
              className={cn(
                backgroundImage !== undefined &&
                  "text-white hover:text-white hover:opacity-80",
              )}
            >
              {secondaryAction.label}
            </ButtonLink>
          )}
        </div>
      )}

      {phone !== undefined && !phoneAsButton && (
        <p
          className={cn(
            "mt-4 text-sm",
            backgroundImage !== undefined
              ? "text-white"
              : isPanel
                ? "opacity-80"
                : "text-muted-foreground",
          )}
        >
          Prefer to talk now?{" "}
          <a
            href={phone.href}
            className="font-medium underline underline-offset-4"
          >
            {phone.label}
          </a>
        </p>
      )}

      {note !== undefined && (
        /*
          ⚠ OPAQUE WHITE OVER AN IMAGE, NEVER DIMMED. Same rule as the
          body above: the scrim is sized so opaque white clears 4.5:1 by
          0.26, and an opacity drops the worst case to 3.71:1. Small
          text is exactly where that matters most, and DEC-088 requires
          scheduling limits be as legible as the claim they qualify.
        */
        <div
          className={cn(
            "mt-6 max-w-prose text-sm leading-6",
            backgroundImage !== undefined
              ? "text-white"
              : isPanel
                ? "opacity-80"
                : "text-muted-foreground",
          )}
        >
          {note}
        </div>
      )}
    </div>
  );

  return (
    <Section
      // Panel is the page's strongest moment, so it gets sparse density
      // and the brand surface; band stays deliberately quiet.
      density={isPanel ? "sparse" : "dense"}
      /*
        `surface` is the fallback, not the current appearance: an image
        overrides it inside `Section`, and this is what comes back if
        the image is ever removed.
      */
      surface={surface ?? (isPanel ? "brand" : "muted")}
      backgroundImage={backgroundImage}
      labelledBy={id}
      className={className}
    >
      {proof !== undefined ? (
        /*
          `lg:items-center` centres the ask against the proof column.

          The proof slot's typical content is the lead form, which is
          roughly twice the height of the title and body beside it.
          Grid's default is `stretch`, so the content cell filled the
          row and its text sat at the top of it, leaving the heading
          level with the form's first field and a large void beneath.

          Scoped to `lg` because that is where the two columns exist.
          Below it the grid is a single column and cross-axis alignment
          has nothing to align against.

          ⚠ NOT GATED ON `variant === "split"` ANY MORE. The two-column
          layout is a property of HAVING a proof column, not of which
          surface the section sits on — `panel` (brand navy) can carry
          the same split now that `/about/` puts its closing lead form
          there. Every other caller is unaffected: no existing `panel`
          call site passes `proof`, so this branch was previously dead
          for all of them and stays exactly as unreachable as before.
        */
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {content}
          <div className="lg:col-span-5">{proof}</div>
        </div>
      ) : (
        content
      )}
    </Section>
  );
}
