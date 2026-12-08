import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import HomeTopics from "@/components/HomeTopics";
import HomeOtherWays from "@/components/HomeOtherWays";
import { JsonLd } from "@family/ui/JsonLd";
import { homeBlocks } from "@/lib/jsonld-site";
import { homeMetadata } from "@/lib/page-meta";

export const metadata: Metadata = homeMetadata("en");

export default function HomePage() {
  return (
    <>
      <JsonLd blocks={homeBlocks("en")} />
      <HomeClient initialCountry="US" topics={<HomeTopics />} otherWays={<HomeOtherWays locale="en" />} />
    </>
  );
}
