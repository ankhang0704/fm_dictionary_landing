"use client";

import { useLanguage } from "@/context/LanguageContext";
import { APP_VERSION, SUPPORT_EMAIL } from "@/lib/site";

const topics = [
  {
    vi: { title: "Báo lỗi", text: "Tên máy, phiên bản hệ điều hành, các bước dẫn đến lỗi.", body: "Tên máy:\nPhiên bản hệ điều hành:\nTôi đã làm gì:\nĐiều xảy ra:\n" },
    en: { title: "Report a problem", text: "Phone model, system version, and the steps that led to it.", body: "Phone model:\nSystem version:\nWhat I did:\nWhat happened:\n" },
  },
  {
    vi: { title: "Góp ý thuật ngữ", text: "Từ còn thiếu, nghĩa chưa đúng hoặc phiên âm sai.", body: "Thuật ngữ:\nĐiều cần sửa hoặc thêm:\nNguồn tham khảo (nếu có):\n" },
    en: { title: "Suggest a term", text: "A missing word, a wrong meaning or a bad transcription.", body: "Term:\nWhat to fix or add:\nSource, if you have one:\n" },
  },
  {
    vi: { title: "Tài khoản và dữ liệu", text: "Viết từ email bạn dùng để đăng nhập. Đừng gửi mật khẩu.", body: "Yêu cầu của tôi:\n" },
    en: { title: "Account and data", text: "Write from the email you sign in with. Never send your password.", body: "My request:\n" },
  },
];

/** Opens the visitor's own mail app with a short template. Nothing is sent from this page. */
export function EmailTopics() {
  const { lang } = useLanguage();
  return (
    <ul className="border-t-2 border-line">
      {topics.map((topic) => {
        const { title, text, body } = topic[lang];
        const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
          `FM Dictionary ${APP_VERSION}: ${title}`,
        )}&body=${encodeURIComponent(body)}`;
        return (
          <li key={topic.en.title} className="border-b-2 border-line">
            <a href={href} className="group block py-5">
              <span className="text-2xl font-extrabold text-sign underline decoration-2 underline-offset-4 group-hover:text-night">
                {title}
              </span>
              <span className="mt-1.5 block">{text}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
