import type { RefObject } from "react";
import type { TranslationType } from "@/locales";

export function BookingReceipt({
  receipt,
  contactEmail,
  headingRef,
  onRestart,
  t,
}: {
  receipt: { code?: string };
  contactEmail: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
  t: TranslationType["bookingPage"];
}) {
  return (
    <div className="workshop-receipt">
      <span className="workshop-receipt-mark" aria-hidden="true">✓</span>
      <h2 tabIndex={-1} ref={headingRef}>{receipt.code ? t.receiptReceived : t.receiptPreviewComplete}</h2>
      {receipt.code ? (
        <>
          <p>{t.receiptConfirmNote}</p>
          <p>{t.receiptEmailNote} {contactEmail.trim()}.</p>
          <p className="workshop-reference"><span>{t.receiptReferenceLabel}</span><strong>{receipt.code}</strong></p>
        </>
      ) : <p>{t.receiptPreviewEnd}</p>}
      <button className="workshop-primary" type="button" onClick={onRestart}>{t.bookAnother} <span aria-hidden="true">↗</span></button>
    </div>
  );
}
