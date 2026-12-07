import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function LegalSection({ title, children }: Props) {
  return (
    <section>
      <h2 className="text-[16px] font-semibold leading-6 text-text-primary">
        {title}
      </h2>
      <div className="mt-2 flex flex-col gap-3">{children}</div>
    </section>
  );
}
