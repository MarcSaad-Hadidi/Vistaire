import { developersMetadata, VistaireDevelopersPage } from "@/components/developers/VistaireDevelopersPage";

export const metadata = developersMetadata("fr");

export default function DevelopersPage() {
  return <VistaireDevelopersPage locale="fr" />;
}
