import type { Metadata } from "next";
import Deck from "@/components/deck";

export const metadata: Metadata = { title: "Payback · Pitch" };

export default function PitchPage() {
  return <Deck />;
}
