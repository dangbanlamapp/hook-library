import type { Metadata } from "next";
import { SavedPage } from "@/components/library/CollectionPage";

export const metadata: Metadata = {
  title: "Collection: Hooked",
  description: "The hooks and transitions you saved.",
};

export default function Page() {
  return <SavedPage />;
}
