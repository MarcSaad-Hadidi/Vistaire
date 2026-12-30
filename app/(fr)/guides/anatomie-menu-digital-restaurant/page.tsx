import {
  buildEditorialGuideMetadata,
  VistaireEditorialGuide
} from "@/components/guides/VistaireEditorialGuide";
import { getEditorialGuide } from "@/lib/editorialGuides";

const guide = getEditorialGuide("menu-anatomy", "fr");

export const metadata = buildEditorialGuideMetadata(guide);

export default function AnatomieMenuDigitalRestaurantPage() {
  return <VistaireEditorialGuide guide={guide} />;
}
