import React, { Suspense } from "react";
import { ContactClient } from "@/components/contact/ContactClient";

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <ContactClient />
    </Suspense>
  );
}
