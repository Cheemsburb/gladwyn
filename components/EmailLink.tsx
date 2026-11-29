"use client";

import { profile } from "@/lib/data";

export default function EmailLink({ className }: { className?: string }) {
  const open = () => {
    const address = `${profile.emailUser}@${profile.emailDomain}`;
    window.location.href = `mailto:${address}`;
  };

  return (
    <button type="button" onClick={open} className={className}>
      Email
    </button>
  );
}
