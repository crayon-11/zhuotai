import React, { Suspense } from "react";
import { ProductsClient } from "@/components/products/ProductsClient";

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <ProductsClient />
    </Suspense>
  );
}
