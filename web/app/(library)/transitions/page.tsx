import { CollectionPage, collectionMetadata } from "@/components/library/CollectionPage";

export const metadata = collectionMetadata("transition");

export default function Page() {
  return <CollectionPage kind="transition" />;
}
