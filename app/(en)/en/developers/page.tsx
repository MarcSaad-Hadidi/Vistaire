import { developersMetadata, VistaireDevelopersPage } from "@/components/developers/VistaireDevelopersPage";

export const metadata = developersMetadata("en");

export default function EnglishDevelopersPage() {
  return <VistaireDevelopersPage locale="en" />;
}
