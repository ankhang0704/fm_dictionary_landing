import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";
import { QuestionGroup, type Question } from "@/components/Questions";
import { T } from "@/components/T";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/support",
  "Cách xử lý khi không cài được APK, không nghe được giọng đọc, micro không hoạt động, không đăng nhập hoặc không đồng bộ được.",
);

const install: Question[] = [
  {
    q: { vi: "Android không cho cài file APK", en: "Android won’t install the APK" },
    a: {
      vi: "Khi mở file, Android sẽ hỏi quyền cài ứng dụng từ nguồn này. Chỉ cấp quyền cho trình duyệt hoặc app Tệp bạn vừa dùng, cài xong thì tắt quyền đó đi. Chỉ tải file từ liên kết trên trang web này.",
      en: "When you open the file, Android asks for permission to install from that source. Allow it only for the browser or Files app you used, then turn it off again. Download the file only from the link on this website.",
    },
  },
  {
    q: { vi: "Tôi không tìm thấy app trên Google Play", en: "I can’t find the app on Google Play" },
    a: {
      vi: "App chưa có trên Google Play. Bản Android hiện chỉ có file APK.",
      en: "The app is not on Google Play yet. For now the Android version is an APK file only.",
    },
  },
];

const sound: Question[] = [
  {
    q: { vi: "Bấm loa nhưng không nghe gì, hoặc nghe sai giọng", en: "The speaker is silent or uses the wrong accent" },
    a: {
      vi: "App dùng giọng đọc của điện thoại. Kiểm tra âm lượng, rồi vào phần chuyển văn bản thành giọng nói trong cài đặt máy và tải giọng tiếng Anh Mỹ hoặc Anh.",
      en: "The app uses your phone’s voice. Check the volume, then open text-to-speech in your phone’s settings and download a US or UK English voice.",
    },
  },
  {
    q: { vi: "Micro không hoạt động", en: "The microphone does nothing" },
    a: {
      vi: "Kiểm tra ba điều: bạn đã đăng nhập, máy có mạng, và app được cấp quyền micro trong cài đặt điện thoại.",
      en: "Check three things: you are signed in, you have a connection, and the app has microphone permission in your phone’s settings.",
    },
  },
  {
    q: { vi: "App báo không nghe rõ", en: "The app says it couldn’t hear me" },
    a: {
      vi: "Đưa máy lại gần, nói to hơn và nói ít nhất khoảng một giây. Mỗi lần ghi dài tối đa 5 giây.",
      en: "Hold the phone closer, speak up, and talk for at least about a second. Each recording lasts up to 5 seconds.",
    },
  },
  {
    q: { vi: "App báo máy chủ AI đang bận", en: "The app says the AI server is busy" },
    a: {
      vi: "Máy chủ hoặc kết nối mạng đang trục trặc. Kiểm tra mạng rồi thử lại sau vài giây. Nếu vẫn bị, có thể bạn đã dùng hết 60 lượt chấm trong giờ đó, hãy đợi sang giờ sau.",
      en: "The server or your connection is having trouble. Check your connection and try again in a few seconds. If it keeps happening, you may have used all 60 checks for the hour, so wait for the next one.",
    },
  },
];

const account: Question[] = [
  {
    q: { vi: "Đăng ký bằng email xong nhưng không đăng nhập được", en: "I registered by email but can’t sign in" },
    a: {
      vi: "Mở email xác nhận và bấm vào liên kết trong đó trước, nhớ kiểm tra cả thư rác. Nếu quên mật khẩu, yêu cầu email đặt lại từ màn hình đăng nhập.",
      en: "Open the verification email and tap its link first, and check your spam folder too. If you forgot your password, request a reset email from the sign-in screen.",
    },
  },
  {
    q: { vi: "Máy mới không có tiến độ cũ", en: "My new phone doesn’t show my progress" },
    a: {
      vi: "Trên máy cũ, đăng nhập rồi bấm đồng bộ trong Hồ sơ hoặc Cài đặt. Sau đó đăng nhập cùng tài khoản trên máy mới.",
      en: "On the old phone, sign in and tap sync in Profile or Settings. Then sign in to the same account on the new phone.",
    },
  },
  {
    q: { vi: "Tôi dùng chung điện thoại với người khác", en: "I share a phone with someone else" },
    a: {
      vi: "Đăng xuất không xóa dữ liệu học trên máy. Để giao máy cho người khác, hãy bấm đồng bộ, đăng xuất, gỡ app rồi cài lại. Mục Xóa dữ liệu trong Cài đặt không dọn hết: tên, ảnh đại diện và dấu hoàn thành lộ trình vẫn còn. Nếu dùng mục đó khi đang đăng nhập, tiến độ trên đám mây cũng mất.",
      en: "Signing out leaves study data on the phone. Before handing the phone over, sync, sign out, then uninstall the app and install it again. Reset Data in Settings does not clear everything: your name, profile picture and completed roadmap lessons stay. If you use it while signed in, your cloud progress is erased too.",
    },
  },
  {
    q: { vi: "Không xóa được tài khoản", en: "Deleting my account fails" },
    a: {
      vi: "Ở bản 1.1.4, bước cuối có thể báo lỗi: dữ liệu trên đám mây đã xóa nhưng tài khoản đăng nhập vẫn còn. Hãy gửi email từ địa chỉ bạn dùng để đăng nhập để chúng tôi xóa nốt, và gỡ app để xóa dữ liệu trên máy. Đừng gửi mật khẩu.",
      en: "In version 1.1.4 the last step may fail: your cloud data is gone but the sign-in account remains. Email us from the address you sign in with and we will remove it, and uninstall the app to clear the data on your phone. Do not send your password.",
    },
  },
];

export default function SupportPage() {
  return (
    <>
      <PageTitle title={<T vi="Hỗ trợ" en="Support" />}>
        <T vi="Chọn vấn đề bạn đang gặp." en="Pick the problem you are having." />
      </PageTitle>
      <QuestionGroup title={{ vi: "Cài đặt app", en: "Installing" }} items={install} />
      <QuestionGroup title={{ vi: "Âm thanh và micro", en: "Sound and microphone" }} items={sound} />
      <QuestionGroup title={{ vi: "Tài khoản và đồng bộ", en: "Account and sync" }} items={account} />
      <section className="page pb-20 pt-10">
        <div className="rounded-panel bg-tint p-7 sm:p-10">
          <h2 className="text-2xl font-extrabold">
            <T vi="Vẫn chưa được?" en="Still stuck?" />
          </h2>
          <p className="mb-6 mt-2 max-w-prose">
            <T
              vi="Gửi email kèm tên máy, phiên bản hệ điều hành và ảnh chụp màn hình lỗi."
              en="Email us with your phone model, system version and a screenshot of the error."
            />
          </p>
          <Link href="/contact" className="button button-sign">
            <T vi="Liên hệ" en="Contact us" />
          </Link>
        </div>
      </section>
    </>
  );
}
