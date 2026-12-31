import Image from "next/image";
import { galleryPhotos } from "@/constants/gallery";
import type { TranslationType } from "@/locales";
import { artworkIds, type Catalogue, type WorkshopOption } from "./booking-types";

export function BookingStepWorkshop({
  catalogue,
  workshops,
  selected,
  onSelect,
  onRetry,
  t,
}: {
  catalogue: Catalogue;
  workshops: WorkshopOption[];
  selected: WorkshopOption | undefined;
  onSelect: (id: string) => void;
  onRetry: () => void;
  t: TranslationType["bookingPage"];
}) {
  return (
    <fieldset className="workshop-notebook workshop-choices">
      <legend className="sr-only">{t.step0Lead} {t.step0Emphasis}</legend>
      {catalogue.status === "loading" && <p className="workshop-message" role="status">{t.loadingWorkshops}</p>}
      {catalogue.status === "error" && (
        <div className="workshop-message">
          <p role="alert">{t.loadWorkshopsError}</p>
          <button className="workshop-back" type="button" onClick={onRetry}>{t.tryAgain}</button>
        </div>
      )}
      {catalogue.status === "ready" && workshops.length === 0 && <p className="workshop-message">{t.noWorkshops}</p>}
      {workshops.map((option) => {
        const sample = galleryPhotos.find(({ id }) => id === artworkIds[option.id]);
        return (
          <label className="workshop-choice" key={option.id}>
            <input
              className="sr-only"
              type="radio"
              name="workshopId"
              value={option.id}
              checked={option.id === selected?.id}
              onChange={() => onSelect(option.id)}
              required
            />
            {sample && <span className="workshop-choice-image"><Image src={sample.image} alt="" fill sizes="68px" /></span>}
            <span className="workshop-choice-copy">
              <strong>{option.title}</strong>
              <span>{option.description}</span>
            </span>
            <span className="workshop-choice-radio" aria-hidden="true" />
          </label>
        );
      })}
    </fieldset>
  );
}
