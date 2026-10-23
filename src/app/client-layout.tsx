"use client";

import { FloatingSocials } from "@/components/common/floating-socials";
import { ScrollToTop } from "@/components/common/scroll-to-top";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FloatingSocials />
      <ScrollToTop />
    </>
  );
}