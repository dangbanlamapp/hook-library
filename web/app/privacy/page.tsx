import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy: Hooked",
  description: "Privacy for the Hooked library of video hooks.",
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="wrap stack-4">
        <h1>Privacy</h1>
        <p>This page is written by the owner of Hooked before launch.</p>
        <p><a className="link" href="/">Back to the library</a></p>
      </div>
    </main>
  );
}
