import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms: Hooked",
  description: "Terms for the Hooked library of video hooks.",
};

export default function TermsPage() {
  return (
    <main className="section">
      <div className="wrap stack-4">
        <h1>Terms</h1>
        <p>This page is written by the owner of Hooked before launch.</p>
        <p><a className="link" href="/">Back to the library</a></p>
      </div>
    </main>
  );
}
