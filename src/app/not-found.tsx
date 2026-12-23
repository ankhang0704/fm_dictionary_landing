import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";
import { NOT_FOUND_TITLE } from "@/lib/site";

/* Clears what it would otherwise inherit from the home page. */
export const metadata: Metadata = {
  title: NOT_FOUND_TITLE.vi,
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <section className="px-2 pb-16 sm:px-4">
      <div className="plate">
        <div className="page py-20 sm:py-28">
          <h1 className="max-w-[16ch] text-display font-black">
            <T vi={"Không tìm thấy trang\u00a0này"} en="We can’t find that page" />
          </h1>
          <p className="mb-8 mt-5 max-w-prose text-lead">
            <T vi="Đường dẫn có thể đã đổi hoặc bị gõ sai." en="The address may have changed or been mistyped." />
          </p>
          <Link href="/" className="button button-white">
            <T vi="Về trang chủ" en="Go to the home page" />
          </Link>
        </div>
      </div>
    </section>
  );
}
