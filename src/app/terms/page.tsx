import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { SUPPORT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/terms",
  "Điều khoản sử dụng ứng dụng FM Dictionary: phạm vi, tài khoản, quyền nội dung và giới hạn trách nhiệm.",
);

const mail = (
  <a href={`mailto:${SUPPORT_EMAIL}`} className="link inline-block max-w-full [overflow-wrap:anywhere]">
    {SUPPORT_EMAIL}
  </a>
);

function Vietnamese() {
  return (
    <>
      <p>Khi cài đặt hoặc sử dụng FM Dictionary, bạn đồng ý với các điều khoản dưới đây.</p>

      <h2>Phạm vi dịch vụ</h2>
      <p>
        FM Dictionary là ứng dụng tra cứu và học từ vựng ngành quản lý cơ sở vật chất. Nội dung, bài kiểm tra và tính năng
        được cung cấp theo nguyên trạng và theo khả năng sẵn có, phục vụ việc tự học và tham khảo cá nhân.
      </p>

      <p>App miễn phí, không có quảng cáo và không bán gói trả phí.</p>

      <h2>Tài khoản</h2>
      <ul>
        <li>Bạn cần đủ 16 tuổi để tạo tài khoản.</li>
        <li>Bạn có thể tạo tài khoản bằng email và mật khẩu, Google hoặc Apple để đồng bộ tiến độ giữa các máy.</li>
        <li>Bạn chịu trách nhiệm giữ kín thông tin đăng nhập và các hoạt động dưới tài khoản của mình.</li>
        <li>
          Chúng tôi có quyền tạm ngưng hoặc hủy tài khoản vi phạm điều khoản hoặc gây ảnh hưởng xấu tới hoạt động của app.
        </li>
      </ul>

      <h2>Quyền nội dung</h2>
      <ul>
        <li>Nội dung từ điển thuộc sở hữu của Thuy Ta. Ứng dụng do An Khang Studio phát triển.</li>
        <li>Bạn được sử dụng app cho việc học cá nhân, không vì mục đích thương mại. Quyền này có giới hạn và không được chuyển nhượng.</li>
        <li>
          Không sao chép, trích xuất dữ liệu tự động, dịch ngược mã nguồn, phân phối lại, sửa đổi hoặc bán lại bất kỳ phần
          nào của app hay dữ liệu của app khi chưa có đồng ý bằng văn bản.
        </li>
      </ul>

      <h2>Giới hạn trách nhiệm</h2>
      <p>
        Chúng tôi cố gắng giữ nội dung chính xác nhưng không bảo đảm nội dung đầy đủ hoặc phù hợp cho mọi mục đích. Với công
        việc liên quan đến an toàn, hãy đối chiếu tài liệu kỹ thuật và quy định hiện hành.
      </p>
      <p>Chúng tôi không chịu trách nhiệm về tổn thất trực tiếp, gián tiếp hoặc ngẫu nhiên phát sinh từ việc sử dụng hoặc không thể sử dụng app.</p>

      <h2>Dịch vụ của bên thứ ba</h2>
      <p>
        App dùng Firebase của Google, đăng nhập Google và Apple, cùng các dịch vụ nhận dạng giọng nói bên ngoài. Các dịch vụ
        này có điều khoản riêng.
      </p>

      <h2>Thay đổi điều khoản</h2>
      <p>Chúng tôi có thể sửa các điều khoản này. Bản mới được cập nhật trong app và có hiệu lực khi đăng tải.</p>

      <h2>Liên hệ</h2>
      <p>Câu hỏi về điều khoản, xin gửi tới {mail}.</p>
    </>
  );
}

function English() {
  return (
    <>
      <p>By installing or using FM Dictionary, you agree to the terms below.</p>

      <h2>What the app provides</h2>
      <p>
        FM Dictionary is a reference and vocabulary app for facility management. Its content, tests and features are provided
        as is and as available, for personal study and reference.
      </p>

      <p>The app is free, with no ads and no paid plans.</p>

      <h2>Accounts</h2>
      <ul>
        <li>You must be at least 16 to create an account.</li>
        <li>You may create an account with email and password, Google or Apple to sync progress between devices.</li>
        <li>You are responsible for keeping your login details private and for activity under your account.</li>
        <li>We may suspend or close accounts that break these terms or disrupt the service.</li>
      </ul>

      <h2>Rights to the content</h2>
      <ul>
        <li>The dictionary content belongs to Thuy Ta. The app is developed by An Khang Studio.</li>
        <li>You may use the app for personal, non-commercial study. This licence is limited and cannot be transferred.</li>
        <li>
          Do not copy, scrape, reverse-engineer, redistribute, modify or resell any part of the app or its data without
          written consent.
        </li>
      </ul>

      <h2>Limits of our liability</h2>
      <p>
        We work to keep the content accurate but do not guarantee that it is complete or fits every purpose. For
        safety-related work, check the technical documents and regulations that apply.
      </p>
      <p>We are not liable for direct, indirect or incidental loss arising from using, or being unable to use, the app.</p>

      <h2>Third-party services</h2>
      <p>
        The app uses Google’s Firebase, Google and Apple sign-in, and outside speech recognition services. Each has its own
        terms.
      </p>

      <h2>Changes to these terms</h2>
      <p>We may change these terms. New versions are published in the app and take effect when posted.</p>

      <h2>Contact</h2>
      <p>For questions about these terms, write to {mail}.</p>
    </>
  );
}

export default function TermsPage() {
  return (
    <>
      <PageTitle title={<T vi="Điều khoản sử dụng" en="Terms of use" />}>
        <T vi="Áp dụng cho ứng dụng FM Dictionary. Cập nhật 25/12/2026." en="Applies to the FM Dictionary app. Updated 25 December 2026." />
      </PageTitle>
      <article className="page pb-24">
        <div className="article max-w-prose [&>h2:first-child]:mt-0">
          <T vi={<Vietnamese />} en={<English />} />
        </div>
      </article>
    </>
  );
}
