import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { SUPPORT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/privacy",
  "FM Dictionary lưu gì trên máy, gửi gì lên đám mây, xử lý bản ghi âm ra sao và cách xóa dữ liệu.",
);

const mail = (
  <a href={`mailto:${SUPPORT_EMAIL}`} className="link inline-block max-w-full [overflow-wrap:anywhere]">
    {SUPPORT_EMAIL}
  </a>
);

function Vietnamese() {
  return (
    <>
      <p>
        FM Dictionary do An Khang Studio phát triển, miễn phí và không có quảng cáo. Trang này nói rõ app lưu gì, gửi gì đi đâu
        và cách bạn xóa dữ liệu.
      </p>

      <h2>Dữ liệu nằm trên máy của bạn</h2>
      <p>
        Bạn dùng app mà không cần tài khoản. Khi đó tiến độ học, từ đã lưu, kết quả kiểm tra, lịch sử tìm kiếm và cài đặt
        chỉ nằm trên điện thoại. App không tự mã hóa phần dữ liệu này.
      </p>

      <h2>Dữ liệu gửi lên khi bạn đăng nhập</h2>
      <p>Bạn đăng nhập bằng email và mật khẩu, Google hoặc Apple. App dùng Firebase của Google để lưu:</p>
      <ul>
        <li>Tên và email. Nếu đăng nhập bằng Google hoặc Apple, app có thể lưu thêm liên kết ảnh đại diện.</li>
        <li>Tiến độ học từ, gồm từ đã lưu, ngày ôn và điểm phát âm. Kết quả bài kiểm tra và mục tiêu mỗi ngày.</li>
        <li>
          Nếu bạn tham gia nhóm học: các chỉ số cho bảng xếp hạng, gồm số từ đã thuộc, số từ học trong ngày và trong tuần,
          chuỗi ngày, chặng học và bài kiểm tra đạt.
        </li>
      </ul>
      <p>Lịch sử tìm kiếm và ảnh đại diện bạn chọn từ thư viện vẫn ở trên máy.</p>
      <p>Firebase và các dịch vụ nhận dạng giọng nói có thể đặt máy chủ ngoài Việt Nam.</p>

      <h2>Điều người khác nhìn thấy</h2>
      <p>
        Người cùng nhóm thấy tên hiển thị, số từ đã thuộc, chuỗi ngày học, chặng học và số bài kiểm tra đạt của bạn. Họ
        không thấy email. Các điểm này được lưu ở nơi mà tài khoản đã đăng nhập khác có thể đọc, nên hãy chọn tên hiển
        thị mà bạn thấy thoải mái khi người khác nhìn thấy.
      </p>
      <p>
        Tên nhóm, tổng điểm và số thành viên hiện trên bảng xếp hạng chung cho mọi người đã đăng nhập. Đừng đặt tên nhóm
        chứa thông tin riêng tư.
      </p>
      <p>Khi bạn báo cáo một người hoặc một nhóm, báo cáo được lưu kèm mã tài khoản của bạn để quản trị viên xem xét.</p>

      <h2>Bản ghi âm khi luyện phát âm</h2>
      <ul>
        <li>App chỉ ghi âm khi bạn chạm nút micro, mỗi lần tối đa khoảng 5 giây.</li>
        <li>
          Đoạn ghi được gửi qua máy chủ trung gian Cloudflare tới dịch vụ nhận dạng giọng nói bên ngoài: Microsoft Azure,
          dự phòng là Groq hoặc Google Gemini.
        </li>
        <li>File tạm trên điện thoại được xóa sau khi xử lý hoặc khi có lỗi. Máy chủ trung gian chỉ chuyển tiếp, không có bước lưu bản ghi âm.</li>
        <li>Các dịch vụ bên ngoài lưu dữ liệu bao lâu là theo chính sách của họ.</li>
      </ul>

      <h2>Quyền trên điện thoại</h2>
      <p>
        App hỏi quyền micro khi bạn luyện phát âm, quyền thông báo khi bạn bật nhắc học, và truy cập ảnh khi bạn đổi ảnh
        đại diện. Bạn từ chối thì vẫn tra từ và học thẻ được. Bản Android có kèm thư viện thống
        kê Firebase của Google, thư viện này có thể ghi nhận dữ liệu sử dụng cơ bản.
      </p>

      <h2>Xóa dữ liệu và tài khoản</h2>
      <ul>
        <li>Xóa dữ liệu học: Cài đặt, Vùng nguy hiểm, Xóa dữ liệu. Nếu đang đăng nhập, tiến độ trên đám mây cũng bị xóa. Tên, ảnh đại diện và dấu hoàn thành lộ trình vẫn còn trên máy.</li>
        <li>
          Xóa tài khoản: Cài đặt, Vùng nguy hiểm, Xóa tài khoản. Bước này xóa hồ sơ và tiến độ trên đám mây, điểm trên
          bảng xếp hạng và tư cách thành viên nhóm. Gỡ app để xóa toàn bộ dữ liệu trên máy.
        </li>
        <li>Nhóm do bạn tạo và báo cáo bạn đã gửi không tự động bị xóa. Hãy giải tán nhóm trước, hoặc viết cho chúng tôi.</li>
        <li>Ở bản 1.1.4, bước cuối có thể báo lỗi và tài khoản đăng nhập vẫn còn. Khi đó hãy gửi email để chúng tôi xóa nốt.</li>
      </ul>

      <h2>Quyền của bạn với dữ liệu</h2>
      <p>
        Theo Luật Bảo vệ dữ liệu cá nhân 2025 của Việt Nam, bạn có quyền biết dữ liệu của mình được dùng ra sao, đồng ý hoặc
        từ chối, rút lại đồng ý, xem, sửa, yêu cầu cung cấp, xóa, hạn chế hoặc phản đối việc xử lý. Bạn cũng có quyền khiếu
        nại, tố cáo hoặc khởi kiện theo quy định của pháp luật.
      </p>
      <p>Một số việc bạn tự làm được ngay:</p>
      <ul>
        <li>Sửa tên hiển thị trong Hồ sơ.</li>
        <li>Ngừng gửi bản ghi âm: tắt quyền micro của app trong cài đặt điện thoại.</li>
        <li>Ngừng đồng bộ dữ liệu mới: đăng xuất. Dữ liệu đã gửi vẫn còn trên đám mây cho tới khi bạn xóa.</li>
        <li>Xóa dữ liệu học hoặc tài khoản theo hướng dẫn ở mục trên.</li>
      </ul>
      <p>
        Với các yêu cầu khác, hãy gửi email tới {mail} từ địa chỉ bạn dùng để đăng nhập và nói rõ bạn muốn làm gì. Việc rút
        lại đồng ý không ảnh hưởng tới phần dữ liệu đã xử lý trước đó.
      </p>

      <h2>Trang web này</h2>
      <p>Trang web chỉ nhớ ngôn ngữ bạn chọn, lưu ngay trong trình duyệt. Mã của trang không có quảng cáo hay công cụ theo dõi.</p>

      <h2>Liên hệ</h2>
      <p>Mọi câu hỏi về dữ liệu của bạn, xin gửi tới {mail}.</p>
    </>
  );
}

function English() {
  return (
    <>
      <p>
        FM Dictionary is developed by An Khang Studio. It is free and has no ads. This page explains what the app stores, what
        it sends and where, and how you can delete your data.
      </p>

      <h2>Data on your phone</h2>
      <p>
        You can use the app without an account. Your progress, saved words, test results, search history and settings then
        stay on your phone only. The app does not add its own encryption to this data.
      </p>

      <h2>Data sent when you sign in</h2>
      <p>You can sign in with email and password, Google or Apple. The app uses Google’s Firebase to store:</p>
      <ul>
        <li>Your name and email. With Google or Apple sign-in, it may also store a link to your profile picture.</li>
        <li>Word progress, including saved words, review dates and pronunciation scores. Test results and your daily goal.</li>
        <li>
          If you join a study group: leaderboard figures, meaning words learned, words studied today and this week, streak,
          stage and tests passed.
        </li>
      </ul>
      <p>Search history and a profile photo picked from your library stay on your phone.</p>
      <p>Firebase and the speech recognition services may use servers outside Vietnam.</p>

      <h2>What other people can see</h2>
      <p>
        People in your group see your display name, words learned, streak, stage and tests passed. They do not see your
        email. These scores are kept where other signed-in accounts are able to read them, so pick a display name you are
        comfortable sharing.
      </p>
      <p>
        Each group’s name, total score and member count appear on the app-wide leaderboard for everyone who is signed in.
        Keep private information out of group names.
      </p>
      <p>When you report a person or group, the report is stored with your account ID for an administrator to review.</p>

      <h2>Pronunciation recordings</h2>
      <ul>
        <li>The app records only when you tap the microphone, for up to about 5 seconds each time.</li>
        <li>
          The clip goes through a Cloudflare relay to an outside speech recognition service: Microsoft Azure, with Groq or
          Google Gemini as backup.
        </li>
        <li>The temporary file on your phone is deleted after processing or an error. The relay only passes the clip on and has no step that saves it.</li>
        <li>How long the outside services keep data follows their own policies.</li>
      </ul>

      <h2>Phone permissions</h2>
      <p>
        The app asks for the microphone when you practise pronunciation, for notifications when you turn on reminders, and
        for photo access when you change your profile picture. If you decline, lookup and flashcards still work.
        The Android version includes Google’s Firebase analytics library, which may record basic usage data.
      </p>

      <h2>Deleting your data and account</h2>
      <ul>
        <li>Study data: Settings, Danger Zone, Reset Data. If you are signed in, your cloud progress is erased too. Your name, profile picture and completed roadmap lessons stay on the phone.</li>
        <li>
          Account: Settings, Danger Zone, Delete Account. This removes your cloud profile and progress, leaderboard scores
          and group memberships. Uninstall the app to clear everything on your phone.
        </li>
        <li>Groups you created and reports you sent are not removed automatically. Disband your groups first, or write to us.</li>
        <li>In version 1.1.4 the last step may show an error and leave your sign-in account in place. If so, email us and we will finish the deletion.</li>
      </ul>

      <h2>Your rights over your data</h2>
      <p>
        Under Vietnam’s 2025 Personal Data Protection Law, you have the right to know how your data is used, to agree or
        refuse, to withdraw your consent, and to view, correct, request a copy of, delete, restrict or object to the
        processing of your data. You may also file a complaint, a denunciation or a lawsuit as the law provides.
      </p>
      <p>Some of this you can do yourself right away:</p>
      <ul>
        <li>Change your display name in Profile.</li>
        <li>Stop sending recordings: turn off the app’s microphone permission in your phone settings.</li>
        <li>Stop syncing new data: sign out. Data already sent stays in the cloud until you delete it.</li>
        <li>Delete your study data or account by following the section above.</li>
      </ul>
      <p>
        For anything else, email {mail} from the address you sign in with and say what you would like done. Withdrawing
        consent does not affect data that was processed before.
      </p>

      <h2>This website</h2>
      <p>The site only remembers your language choice, stored in your browser. Its code has no ads or tracking tools.</p>

      <h2>Contact</h2>
      <p>For any question about your data, write to {mail}.</p>
    </>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageTitle title={<T vi="Quyền riêng tư" en="Privacy" />}>
        <T vi="Áp dụng cho ứng dụng FM Dictionary. Cập nhật 24/12/2026." en="Applies to the FM Dictionary app. Updated 24 December 2026." />
      </PageTitle>
      <article className="page pb-24">
        <div className="article max-w-prose [&>h2:first-child]:mt-0">
          <T vi={<Vietnamese />} en={<English />} />
        </div>
      </article>
    </>
  );
}
