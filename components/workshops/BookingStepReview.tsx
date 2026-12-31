import type { TranslationType } from "@/locales";
import type { BookingDetails } from "./booking-types";

export function BookingStepReview({
  workshopTitle,
  preferredDate,
  formattedDate,
  today,
  details,
  onEditDate,
  t,
}: {
  workshopTitle?: string;
  preferredDate?: string;
  formattedDate?: string;
  today: string;
  details: BookingDetails;
  onEditDate: () => void;
  t: TranslationType["bookingPage"];
}) {
  return (
    <>
      <dl className="workshop-review">
        <div><dt>{t.reviewWorkshop}</dt><dd>{workshopTitle}</dd></div>
        <div><dt>{t.reviewDate}</dt><dd>{formattedDate}</dd></div>
        <div><dt>{t.reviewGroupSize}</dt><dd>{details.seatCount}</dd></div>
        <div><dt>{t.reviewName}</dt><dd>{details.contactName.trim()}</dd></div>
        <div><dt>{t.reviewEmail}</dt><dd>{details.contactEmail.trim()}</dd></div>
        <div><dt>{t.reviewPhone}</dt><dd>{details.contactPhone.trim()}</dd></div>
        {details.notes.trim() && <div><dt>{t.reviewNotes}</dt><dd>{details.notes.trim()}</dd></div>}
      </dl>
      {(!preferredDate || preferredDate < today) && (
        <button className="workshop-back" type="button" onClick={onEditDate}>{t.editDate}</button>
      )}
      <p className="workshop-review-note">{t.reviewNote}</p>
    </>
  );
}
