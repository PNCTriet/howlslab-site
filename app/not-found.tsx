"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AppleButton } from "@/components/apple-button";
import { useLanguage } from "@/components/language-provider";

export default function NotFound() {
  const { ui } = useLanguage();

  useEffect(() => {
    document.title = ui.notFoundTitleBar;
  }, [ui.notFoundTitleBar]);

  return (
    <div className="mx-auto max-w-[640px] px-6 py-24 text-center md:py-36">
      <p className="text-[14px] font-medium text-ink-secondary">{ui.notFoundKicker}</p>
      <h1 className="mt-3 text-[40px] font-semibold tracking-[-0.025em] text-foreground md:text-[56px]">
        {ui.notFoundTitle}
      </h1>
      <p className="mt-4 text-[17px] leading-[1.47] text-ink-secondary">{ui.notFoundBody}</p>
      <div className="mt-8 flex justify-center">
        <AppleButton nativeButton={false} render={<Link href="/" />}>
          {ui.notFoundCta}
        </AppleButton>
      </div>
    </div>
  );
}
