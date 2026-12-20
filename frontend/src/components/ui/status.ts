// src/components/ui/status.ts
export type Tone =
  | "brand"
  | "sky"
  | "amber"
  | "rose"
  | "slate"
  | "violet"
  | "success";

export const leadStatusTone: Record<string, Tone> = {
  new: "brand",
  contacted: "sky",
  in_progress: "amber",
  closed: "slate",
};

export const quoteStatusTone: Record<string, Tone> = {
  draft: "slate",
  sent: "sky",
  accepted: "success",
  rejected: "rose",
};

export const statusLabel: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In Progress",
  closed: "Closed",
  draft: "Draft",
  sent: "Sent",
  accepted: "Accepted",
  rejected: "Rejected",
};
