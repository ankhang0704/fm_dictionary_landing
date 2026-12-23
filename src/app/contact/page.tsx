import { EmailTopics } from "@/components/EmailTopics";
import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { SUPPORT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Gửi email cho FM Dictionary để báo lỗi, góp ý thuật ngữ hoặc hỏi về tài khoản.",
);

export default function ContactPage() {
  return (
    <>
      <PageTitle title={<T vi="Liên hệ" en="Contact us" />}>
        <T
          vi="Chọn một mục để mở ứng dụng email với mẫu soạn sẵn, hoặc tự viết tới địa chỉ email của chúng tôi."
          en="Pick a topic to open your mail app with a short template, or write to our email address yourself."
        />
      </PageTitle>
      <section className="page grid gap-12 pb-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
        <EmailTopics />
        <div className="self-start rounded-panel bg-tint p-7">
          <h2 className="text-xl font-extrabold">Email</h2>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link mt-2 inline-block break-all text-[0.9375rem] sm:text-base">
            {SUPPORT_EMAIL}
          </a>
        </div>
      </section>
    </>
  );
}
