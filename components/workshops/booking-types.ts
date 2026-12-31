export interface WorkshopOption {
  id: string;
  title: string;
  description: string;
  maxGroupSize: number;
}

export type Catalogue =
  | { status: "loading" | "error" }
  | { status: "ready"; workshops: WorkshopOption[] };

export const emptyDetails = {
  preferredDate: "",
  seatCount: "1",
  contactName: "",
  contactPhone: "",
  contactEmail: "",
  notes: "",
};

export type BookingDetails = typeof emptyDetails;
export type FieldErrors = Partial<Record<keyof BookingDetails, string>>;

export const artworkIds: Record<string, string> = {
  acrylic: "first-mark",
  watercolor: "colour-notes",
  pottery: "painted-pottery",
};
