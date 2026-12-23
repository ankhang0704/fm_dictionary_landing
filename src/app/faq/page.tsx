import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";
import { QuestionGroup, type Question } from "@/components/Questions";
import { T } from "@/components/T";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/faq",
  "Trả lời về giá, tài khoản, dùng khi mất mạng, lịch ôn tập, phát âm và đồng bộ trong FM Dictionary.",
);

const start: Question[] = [
  {
    q: { vi: "App có mất phí không?", en: "Does the app cost anything?" },
    a: { vi: "Không. App miễn phí trên App Store và không có quảng cáo.", en: "No. The app is free on the App Store and has no ads." },
  },
  {
    q: { vi: "Tôi có cần tạo tài khoản không?", en: "Do I need an account?" },
    a: {
      vi: "Không cần để tra từ và học. Ở bước đăng nhập khi mở app lần đầu, chọn “Tiếp tục cục bộ”. Bạn chỉ cần tài khoản để chấm phát âm, đồng bộ, vào nhóm học và nhận từ vựng, bài kiểm tra mới.",
      en: "Not to look up words or study. At the sign-in step on first launch, choose “Continue Locally”. You need an account only for pronunciation scoring, sync, study groups and new word or test updates.",
    },
  },
  {
    q: { vi: "App chạy trên máy nào?", en: "Which phones does it run on?" },
    a: {
      vi: "iPhone và iPad dùng iOS hoặc iPadOS 15 trở lên. Trên Android, bạn cài bằng file APK. App hiện chưa có trên Google Play.",
      en: "iPhone and iPad on iOS or iPadOS 15 and later. On Android you install an APK file. The app is not on Google Play yet.",
    },
  },
  {
    q: { vi: "Không có mạng thì dùng được gì?", en: "What works without a connection?" },
    a: {
      vi: "Tra từ, thẻ ghi nhớ, ôn tập, quiz, 50 bài kiểm tra, từ đã lưu và lộ trình. Nghe đọc từ khi mất mạng còn tùy điện thoại đã có giọng tiếng Anh dùng ngoại tuyến hay chưa.",
      en: "Lookup, flashcards, reviews, quizzes, the 50 tests, saved words and the roadmap. Hearing words offline depends on whether your phone has an offline English voice installed.",
    },
  },
];

const learning: Question[] = [
  {
    q: { vi: "Vì sao gõ tiếng Việt không dấu không ra kết quả?", en: "Why does Vietnamese without accents find nothing?" },
    a: {
      vi: "Ô tìm kiếm trong app cần tiếng Việt đủ dấu: “phòng” có kết quả, “phong” thì không. Ô tra thử trên trang web này chấp nhận cả hai cách gõ.",
      en: "Search in the app needs full Vietnamese accents: “phòng” finds words, “phong” does not. The sample search on this website accepts both.",
    },
  },
  {
    q: { vi: "App hẹn ngày ôn như thế nào?", en: "How does the app schedule reviews?" },
    a: {
      vi: "Bấm Nhớ liên tiếp thì khoảng cách tăng dần: 1, 3, 7 rồi 30 ngày. Bấm Quên thì từ đó quay lại sau 10 phút và tính lại từ đầu.",
      en: "Each Remembered in a row widens the gap: 1, 3, 7, then 30 days. Forgot brings the word back in 10 minutes and starts over.",
    },
  },
  {
    q: { vi: "Bậc A1 đến C2 trong app có phải trình độ CEFR không?", en: "Are levels A1 to C2 my CEFR level?" },
    a: {
      vi: "Không. App xếp bậc theo số thuật ngữ bạn đã thuộc. Bậc này không thay cho chứng chỉ tiếng Anh.",
      en: "No. The app sets your level from how many terms you have learned. It does not stand in for an English certificate.",
    },
  },
  {
    q: { vi: "Quiz và bài kiểm tra khác nhau thế nào?", en: "How do quizzes and tests differ?" },
    a: {
      vi: "Quiz do bạn tự tạo từ thuật ngữ, cần đúng 90% để đạt, riêng quiz 5 câu cần đúng 4. 50 bài kiểm tra có sẵn câu hỏi tiếng Anh về công việc quản lý tòa nhà, mỗi câu 60 giây, cần đúng 80% để mở bài kế tiếp.",
      en: "You build quizzes from the terms and pass at 90%, or 4 out of 5 on a five-question quiz. The 50 tests have fixed questions in English about facility work, 60 seconds each, and need 80% to unlock the next one.",
    },
  },
];

const voice: Question[] = [
  {
    q: { vi: "Giọng đọc trong app là của ai?", en: "Whose voice reads the words?" },
    a: {
      vi: "Đó là giọng đọc có sẵn trên điện thoại của bạn, không phải bản ghi âm. Vì vậy giọng UK và US nghe khác nhau tùy máy.",
      en: "It is your phone’s built-in voice, not a recording. How the UK and US accents sound therefore varies by phone.",
    },
  },
  {
    q: { vi: "Điểm phát âm có chính xác không?", en: "How accurate is the pronunciation score?" },
    a: {
      vi: "Hãy xem đó là gợi ý để luyện. App so chữ mà máy nghe được với thuật ngữ trên thẻ, không phân tích trọng âm hay từng âm.",
      en: "Treat it as a practice hint. The app compares the text it heard with the term on the card. It does not analyse stress or individual sounds.",
    },
  },
  {
    q: { vi: "Đoạn ghi âm của tôi đi đâu?", en: "Where does my recording go?" },
    a: {
      vi: "App gửi đoạn ghi âm qua máy chủ trung gian Cloudflare tới dịch vụ nhận dạng giọng nói bên ngoài, rồi xóa file tạm trên máy. Các dịch vụ đó lưu dữ liệu bao lâu là theo chính sách của họ. Trang Quyền riêng tư có đầy đủ chi tiết.",
      en: "The app sends it through a Cloudflare relay to an outside speech recognition service, then deletes the temporary file on your phone. How long those services keep data follows their own policies. The Privacy page has the details.",
    },
  },
];

const account: Question[] = [
  {
    q: { vi: "Đổi điện thoại thì có mất tiến độ không?", en: "Will I lose my progress on a new phone?" },
    a: {
      vi: "Trước khi đổi máy, hãy đăng nhập rồi bấm đồng bộ trong Hồ sơ hoặc Cài đặt. Tiến độ học từ, từ đã lưu và kết quả bài kiểm tra sẽ theo tài khoản. Lịch sử tìm kiếm và ảnh đại diện chọn từ máy thì không. Mục tiêu mỗi ngày và giờ nhắc học cũng cần đặt lại.",
      en: "Before you switch, sign in and tap sync in Profile or Settings. Word progress, saved words and test results follow your account. Search history and a photo picked from your phone do not. You also need to set your daily goal and reminder again.",
    },
  },
  {
    q: { vi: "Người cùng nhóm thấy gì về tôi?", en: "What can people in my group see?" },
    a: {
      vi: "Tên hiển thị, số từ đã thuộc, chuỗi ngày học, chặng học và số bài kiểm tra đạt. Họ không thấy email của bạn. Tên nhóm và tổng điểm của nhóm còn hiện trên bảng xếp hạng chung.",
      en: "Your display name, words learned, streak, stage and tests passed. They do not see your email. Your group’s name and total score also appear on the app-wide leaderboard.",
    },
  },
  {
    q: { vi: "Làm sao để xóa tài khoản?", en: "How do I delete my account?" },
    a: {
      vi: "Mở Hồ sơ, bấm biểu tượng menu ở đầu màn hình, vào Cài đặt, kéo tới Vùng nguy hiểm rồi chọn Xóa tài khoản. Bạn cần có mạng và xác nhận đăng nhập lại. Ở bản 1.1.4, bước cuối có thể báo lỗi và tài khoản đăng nhập vẫn còn. Khi đó hãy gửi email để chúng tôi xóa nốt.",
      en: "Open Profile, tap the menu icon at the top, go to Settings, scroll to Danger Zone and choose Delete Account. You need a connection and must sign in again to confirm. In version 1.1.4 the last step may show an error and leave your sign-in account in place. If so, email us and we will finish it.",
    },
  },
];

export default function FaqPage() {
  return (
    <>
      <PageTitle title={<T vi="Hỏi đáp" en="Questions and answers" />} />
      <QuestionGroup title={{ vi: "Bắt đầu", en: "Getting started" }} items={start} />
      <QuestionGroup title={{ vi: "Học và ôn tập", en: "Studying" }} items={learning} />
      <QuestionGroup title={{ vi: "Nghe và phát âm", en: "Listening and speaking" }} items={voice} />
      <QuestionGroup title={{ vi: "Tài khoản và dữ liệu", en: "Account and data" }} items={account} />
      <p className="page pb-20 pt-8 text-lg">
        <T vi="Không thấy câu hỏi của bạn? " en="Can’t find your question? " />
        <Link href="/contact" className="link">
          <T vi="Gửi email cho chúng tôi" en="Email us" />
        </Link>
      </p>
    </>
  );
}
