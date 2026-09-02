"use client";

import Contact from "../../../components/Contact";
import BackButton from "../../../components/BackButton";
import PageShell from "../../../components/PageShell";

export default function ContactPage() {
  return (
    <PageShell>
      <BackButton />
      <Contact />
    </PageShell>
  );
}
