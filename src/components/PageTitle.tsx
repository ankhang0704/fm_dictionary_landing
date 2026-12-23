import type { ReactNode } from "react";

export function PageTitle({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="page pb-10 pt-12 sm:pb-14 sm:pt-20">
      <h1 className="max-w-[20ch] text-title font-black">{title}</h1>
      {children && <div className="mt-4 max-w-prose text-lead text-quiet">{children}</div>}
    </div>
  );
}
