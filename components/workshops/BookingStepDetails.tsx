import type { TranslationType } from "@/locales";
import { WorkshopDateField } from "./WorkshopDateField";
import type { BookingDetails, FieldErrors } from "./booking-types";

export function BookingStepDetails({
  details,
  fieldErrors,
  today,
  maxGroupSize,
  groupSize,
  onUpdate,
  t,
}: {
  details: BookingDetails;
  fieldErrors: FieldErrors;
  today: string;
  maxGroupSize: number;
  groupSize: number;
  onUpdate: <K extends keyof BookingDetails>(key: K, value: string) => void;
  t: TranslationType["bookingPage"];
}) {
  return (
    <div className="workshop-notebook workshop-fields">
      <WorkshopDateField
        value={details.preferredDate}
        today={today}
        error={fieldErrors.preferredDate}
        onChange={(value) => onUpdate("preferredDate", value)}
      />
      <div className="workshop-group">
        <label htmlFor="workshop-seat-count">{t.groupSizeLabel} (1–{maxGroupSize})</label>
        <div className="workshop-guest-control">
          <button
            type="button"
            aria-label={t.removeGuestLabel}
            disabled={groupSize <= 1}
            onClick={() => onUpdate("seatCount", String(Math.max(1, Math.trunc(groupSize) - 1)))}
          >−</button>
          <input
            id="workshop-seat-count"
            name="seatCount"
            type="number"
            min="1"
            max={maxGroupSize}
            step="1"
            required
            value={details.seatCount}
            aria-invalid={Boolean(fieldErrors.seatCount)}
            aria-describedby={fieldErrors.seatCount ? "workshop-guest-error" : undefined}
            onChange={(event) => onUpdate("seatCount", event.target.value)}
          />
          <button
            type="button"
            aria-label={t.addGuestLabel}
            disabled={groupSize >= maxGroupSize}
            onClick={() => onUpdate("seatCount", String(Math.min(maxGroupSize, Math.max(1, Math.trunc(groupSize) + 1))))}
          >+</button>
        </div>
        {fieldErrors.seatCount && <p className="workshop-field-error" id="workshop-guest-error">{fieldErrors.seatCount}</p>}
      </div>
      <label>
        <span id="workshop-name-label">{t.nameLabel}</span>
        <input
          name="contactName"
          aria-labelledby="workshop-name-label"
          autoComplete="name"
          maxLength={100}
          required
          aria-invalid={Boolean(fieldErrors.contactName)}
          aria-describedby={fieldErrors.contactName ? "workshop-name-error" : undefined}
          value={details.contactName}
          onChange={(event) => onUpdate("contactName", event.target.value)}
        />
        {fieldErrors.contactName && <span className="workshop-field-error" id="workshop-name-error">{fieldErrors.contactName}</span>}
      </label>
      <label>
        <span id="workshop-phone-label">{t.phoneLabel}</span>
        <input
          name="contactPhone"
          aria-labelledby="workshop-phone-label"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          aria-invalid={Boolean(fieldErrors.contactPhone)}
          aria-describedby={fieldErrors.contactPhone ? "workshop-phone-error" : undefined}
          required
          value={details.contactPhone}
          onChange={(event) => onUpdate("contactPhone", event.target.value)}
        />
        {fieldErrors.contactPhone && <span className="workshop-field-error" id="workshop-phone-error">{fieldErrors.contactPhone}</span>}
      </label>
      <label>
        {t.emailLabel}
        <input
          name="contactEmail"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          aria-invalid={Boolean(fieldErrors.contactEmail)}
          aria-describedby={fieldErrors.contactEmail ? "workshop-email-error" : undefined}
          value={details.contactEmail}
          onChange={(event) => onUpdate("contactEmail", event.target.value)}
        />
        {fieldErrors.contactEmail && <span className="workshop-field-error" id="workshop-email-error">{fieldErrors.contactEmail}</span>}
      </label>
      <label className="workshop-notes">
        {t.notesLabel} <span>{t.notesOptional}</span>
        <textarea
          name="notes"
          rows={2}
          maxLength={500}
          placeholder={t.notesPlaceholder}
          value={details.notes}
          onChange={(event) => onUpdate("notes", event.target.value)}
        />
      </label>
    </div>
  );
}
