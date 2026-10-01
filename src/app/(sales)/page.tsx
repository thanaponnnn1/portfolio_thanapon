import type { Metadata } from "next";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FreeCheck } from "@/components/home/FreeCheck";
import { Hero } from "@/components/home/Hero";
import { Problems } from "@/components/home/Problems";
import { Process } from "@/components/home/Process";
import { StartingPrices } from "@/components/home/StartingPrices";
import { Stats } from "@/components/home/Stats";
import { Trust } from "@/components/home/Trust";
import { WhyMe } from "@/components/home/WhyMe";

// The root layout has no canonical; each sales page declares its own.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Problems />
      <FeaturedWork />
      <StartingPrices />
      <Process />
      <WhyMe />
      <Trust />
      <FreeCheck />
    </>
  );
}
