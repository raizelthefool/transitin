import type { Metadata } from "next";
import ExplorePlaces from "@/components/explore-places";
import { places } from "@/lib/places";

export const metadata: Metadata = {
  title: "Jelajahi Tempat | Malang Transit",
  description: "Temukan destinasi dan ruang publik di Kota Malang.",
};

export default function ExplorePage() {
  return <ExplorePlaces places={places} />;
}
