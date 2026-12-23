import Link from "next/link";
import { DownloadPlate } from "@/components/DownloadPlate";
import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "FM Dictionary dành cho ai, ai biên soạn nội dung và ai phát triển ứng dụng.",
);

const people = [
  { role: { vi: "Biên soạn và sở hữu nội dung", en: "Content author and owner" }, name: "Thuy Ta" },
  { role: { vi: "Thiết kế và phát triển ứng dụng", en: "App design and development" }, name: "An Khang Studio" },
];

export default function AboutPage() {
  return (
    <>
      <PageTitle
        title={<T vi="Để thuật ngữ tiếng Anh không cản việc của bạn" en="So English terms don’t slow your work down" />}
      />
      <section className="page grid gap-12 pb-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
        <div className="max-w-prose space-y-5 text-lead">
          <p>
            <T
              vi="FM là viết tắt của Facility Management, tức quản lý cơ sở vật chất: giữ cho một tòa nhà vận hành an toàn mỗi ngày, từ thang máy, điện, điều hòa đến vệ sinh, lễ tân và hợp đồng thuê."
              en="FM stands for facility management: keeping a building safe and running every day, from lifts, power and air conditioning to cleaning, reception and leases."
            />
          </p>
          <p>
            <T
              vi="Tài liệu của ngành phần lớn viết bằng tiếng Anh. FM Dictionary gom 1.847 thuật ngữ vào một chỗ, giải thích bằng tiếng Việt, và giúp bạn học lại cho đến khi nhớ."
              en="Much of the field’s documentation is in English. FM Dictionary gathers 1,847 terms in one place, explains them in Vietnamese, and helps you revisit them until they stick."
            />
          </p>
          <p>
            <T
              vi="App dành cho sinh viên, kỹ sư, ban quản lý tòa nhà và người làm dịch vụ trong ngành."
              en="It is made for students, engineers, building managers and service staff in the field."
            />
          </p>
          <p>
            <T vi="Thấy từ nào thiếu hoặc chưa đúng? " en="Found a missing or wrong term? " />
            <Link href="/contact" className="link">
              <T vi="Góp ý cho chúng tôi" en="Tell us" />
            </Link>
          </p>
        </div>
        <dl className="self-start rounded-panel bg-tint p-7">
          {people.map((person) => (
            <div key={person.name} className="border-t-2 border-line py-4 first:border-0 first:pt-0 last:pb-0">
              <dt className="text-quiet">
                <T {...person.role} />
              </dt>
              <dd className="text-2xl font-extrabold">{person.name}</dd>
            </div>
          ))}
        </dl>
      </section>
      <DownloadPlate />
    </>
  );
}
