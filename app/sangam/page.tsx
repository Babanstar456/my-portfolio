import type { Metadata } from "next"
import { SangamStory } from "@/components/sangam/sangam"

export const metadata: Metadata = {
  title: "New Kolkata Sangam — a scroll story (concept by Tathagata Sengupta)",
  description:
    "A scroll-driven design concept for New Kolkata Sangam and the Indraprastha Clubhouse, by Tathagata Sengupta. Not an official Alcove Realty website.",
}

export default function Page() {
  return <SangamStory />
}
