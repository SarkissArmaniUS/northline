import { notFound } from "next/navigation";

// Any URL that matches no real page lands here so the localized not-found page is rendered.
export default function CatchAll() {
    notFound();
}
