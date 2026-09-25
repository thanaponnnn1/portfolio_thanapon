import { business } from "@/data/business";

/**
 * Opens the chat with a pre-filled message, so the visitor only has to press
 * send. Only an Official Account supports pre-filled text (oaMessage); a
 * personal account gets the plain add-friend link.
 */
export function lineMessageUrl(text: string): string {
  if (!business.lineIsOfficial) return business.lineUrl;
  return `https://line.me/R/oaMessage/${encodeURIComponent(business.lineId)}/?${encodeURIComponent(text)}`;
}
