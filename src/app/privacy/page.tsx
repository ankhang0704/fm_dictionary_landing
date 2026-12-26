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

      <h2>Độ tuổi và sự đồng ý</h2>
      <p>
        Bạn cần đủ 16 tuổi để tạo tài khoản. Nếu bạn biết một người dưới 16 tuổi đã tạo tài khoản, hãy gửi email tới {mail} để
        chúng tôi xóa.
      </p>
      <p>
        Trước khi tạo tài khoản, app hỏi bạn đồng ý với chính sách này, dù bạn dùng email, Google hay Apple. App lưu phiên
        bản chính sách và thời điểm bạn đồng ý.
      </p>
      <p>
        Bản 1.1.5 trở xuống chưa có bước này. Nếu bạn đã có tài khoản, app hỏi một lần sau khi bạn cập nhật lên bản mới hơn.
      </p>
      <p>Khi có thay đổi quan trọng, app sẽ hỏi lại.</p>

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
        <li>Phiên bản chính sách và thời điểm bạn đồng ý.</li>
        <li>
          Nếu bạn tham gia nhóm học: các chỉ số cho bảng xếp hạng, gồm số từ đã thuộc, số từ học trong ngày và trong tuần,
          chuỗi ngày, chặng học và bài kiểm tra đạt.
        </li>
      </ul>
      <p>Lịch sử tìm kiếm và ảnh đại diện bạn chọn từ thư viện vẫn ở trên máy.</p>
      <p>
        App tải nội dung từ điển mới qua máy chủ Cloudflare. Mã tài khoản của bạn được dùng để giới hạn số lượt gọi tới máy
        chủ này.
      </p>
      <p>Google, Cloudflare, Microsoft và Groq có thể xử lý dữ liệu trên máy chủ đặt ngoài Việt Nam.</p>

      <h2>Thời gian lưu</h2>
      <ul>
        <li>Tiến độ học và kết quả kiểm tra trên đám mây: tới khi bạn xóa dữ liệu học hoặc xóa tài khoản.</li>
        <li>Tên, email và thời điểm bạn đồng ý: tới khi bạn xóa tài khoản.</li>
        <li>Chỉ số trên bảng xếp hạng nhóm: tới khi bạn rời nhóm hoặc xóa tài khoản.</li>
        <li>Báo cáo bạn đã gửi: tới khi bạn yêu cầu xóa.</li>
      </ul>

      <h2>Điều người khác nhìn thấy</h2>
      <p>
        Người cùng nhóm thấy tên hiển thị, số từ đã thuộc, số từ học trong ngày và trong tuần, chuỗi ngày học, chặng học và
        số bài kiểm tra đạt của bạn. Họ không thấy email. Các điểm này được lưu ở nơi mà tài khoản đã đăng nhập khác có thể
        đọc, nên hãy chọn tên hiển thị mà bạn thấy thoải mái khi người khác nhìn thấy.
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
        <li>Xóa dữ liệu học: Cài đặt, Vùng nguy hiểm, Xóa dữ liệu. Nếu đang đăng nhập, tiến độ trên đám mây cũng bị xóa, còn các chỉ số trên bảng xếp hạng về 0 và vẫn kèm tên hiển thị. Tên, ảnh đại diện và cài đặt vẫn được giữ.</li>
        <li>
          Xóa tài khoản: Cài đặt, Vùng nguy hiểm, Xóa tài khoản. Bước này xóa hồ sơ và tiến độ trên đám mây, điểm trên
          bảng xếp hạng, tư cách thành viên nhóm và dữ liệu của bạn trên máy.
        </li>
        <li>Nhóm do bạn tạo được giao cho một thành viên còn lại, hoặc bị xóa nếu không còn ai.</li>
        <li>Báo cáo bạn đã gửi không tự động bị xóa. Hãy viết cho chúng tôi nếu bạn muốn xóa.</li>
      </ul>
      <p>Nếu bạn đang dùng bản cũ, hãy cập nhật app trước khi xóa:</p>
      <ul>
        <li>Bản 1.1.5 trở xuống không giao lại hay xóa nhóm do bạn tạo. Hãy giải tán nhóm trước, hoặc viết cho chúng tôi.</li>
        <li>
          Bản 1.1.4 trở xuống có thể báo lỗi ở bước cuối và tài khoản đăng nhập vẫn còn. Khi đó hãy gửi email để chúng tôi xóa
          nốt, và gỡ app để xóa dữ liệu trên máy. Khi bạn xóa dữ liệu học, dấu hoàn thành lộ trình vẫn còn trên máy.
        </li>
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
        <li>Rút lại sự đồng ý: xóa tài khoản. Bạn vẫn dùng app được mà không cần đăng nhập.</li>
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

      <h2>Age and consent</h2>
      <p>
        You must be at least 16 to create an account. If you know that someone under 16 has created one, email {mail} and we
        will delete it.
      </p>
      <p>
        Before you create an account, the app asks you to agree to this policy, whether you use email, Google or Apple. It
        stores the policy version and the time you agreed.
      </p>
      <p>
        Version 1.1.5 and earlier do not have this step. If you already have an account, the app asks once after you update to
        a newer version.
      </p>
      <p>When something important changes, the app will ask again.</p>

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
        <li>The policy version and the time you agreed to it.</li>
        <li>
          If you join a study group: leaderboard figures, meaning words learned, words studied today and this week, streak,
          stage and tests passed.
        </li>
      </ul>
      <p>Search history and a profile photo picked from your library stay on your phone.</p>
      <p>
        The app downloads new dictionary content through a Cloudflare server. Your account ID is used to limit the number of
        requests to that server.
      </p>
      <p>Google, Cloudflare, Microsoft and Groq may process data on servers outside Vietnam.</p>

      <h2>How long data is kept</h2>
      <ul>
        <li>Study progress and test results in the cloud: until you reset your study data or delete your account.</li>
        <li>Your name, email and the time you agreed: until you delete your account.</li>
        <li>Group leaderboard figures: until you leave the group or delete your account.</li>
        <li>Reports you sent: until you ask us to delete them.</li>
      </ul>

      <h2>What other people can see</h2>
      <p>
        People in your group see your display name, words learned, words studied today and this week, streak, stage and tests
        passed. They do not see your email. These scores are kept where other signed-in accounts are able to read them, so
        pick a display name you are comfortable sharing.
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
        <li>Study data: Settings, Danger Zone, Reset Data. If you are signed in, your cloud progress is erased too, and your leaderboard figures go back to 0 but still show your display name. Your name, profile picture and settings are kept.</li>
        <li>
          Account: Settings, Danger Zone, Delete Account. This removes your cloud profile and progress, leaderboard scores,
          group memberships and your data on the phone.
        </li>
        <li>A group you created is handed over to a remaining member, or deleted if nobody else is in it.</li>
        <li>Reports you sent are not deleted automatically. Write to us if you want them deleted.</li>
      </ul>
      <p>If you use an older version, update the app before you delete anything:</p>
      <ul>
        <li>Version 1.1.5 and earlier do not hand over or delete groups you created. Disband them first, or write to us.</li>
        <li>
          Version 1.1.4 and earlier may show an error at the last step and leave your sign-in account in place. If so, email us
          and we will finish the deletion, and uninstall the app to clear the data on your phone. When you reset your study
          data, completed roadmap lessons stay on the phone.
        </li>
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
        <li>Withdraw your consent: delete your account. You can keep using the app without signing in.</li>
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
        <T vi="Áp dụng cho ứng dụng FM Dictionary. Phiên bản 25/12/2026." en="Applies to the FM Dictionary app. Version of 25 December 2026." />
      </PageTitle>
      <article className="page pb-24">
        <div className="article max-w-prose [&>h2:first-child]:mt-0">
          <T vi={<Vietnamese />} en={<English />} />
        </div>
      </article>
    </>
  );
}
