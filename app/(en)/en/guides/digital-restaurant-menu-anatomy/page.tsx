import {
  buildEditorialGuideMetadata,
  VistaireEditorialGuide
} from "@/components/guides/VistaireEditorialGuide";
import { getEditorialGuide } from "@/lib/editorialGuides";

const guide = getEditorialGuide("menu-anatomy", "en");

export const metadata = buildEditorialGuideMetadata(guide);

export default function DigitalRestaurantMenuAnatomyPage() {
  return <VistaireEditorialGuide guide={guide} />;
}
