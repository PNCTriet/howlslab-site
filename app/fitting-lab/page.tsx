import type { Metadata } from "next";
import { FittingHome } from "@/components/fitting-home";
import "@/components/home-proposal/proposal.css";

const title = "Fitting Lab by HOWLSLAB – AI virtual try-on for fashion brands";
const description =
  "Fitting Lab is AI virtual try-on for fashion brands. Howls Lab builds brand demo rooms, shareable links, lead tracking, and the AI layer around try-on.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/fitting-lab" },
  openGraph: {
    title,
    description,
    url: "/fitting-lab",
  },
};

export default function FittingLabPage() {
  return <FittingHome />;
}
