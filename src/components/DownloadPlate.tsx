import { StoreLinks } from "@/components/StoreLinks";
import { T } from "@/components/T";

export function DownloadPlate() {
  return (
    <section id="download" className="page py-16 sm:py-24">
      <div className="plate px-6 py-12 sm:px-14 sm:py-16">
        <h2 className="max-w-[20ch] text-title font-black">
          <T vi={"Tải app để tra đủ 1.847 thuật\u00a0ngữ"} en="Get the app for all 1,847 terms" />
        </h2>
        <p className="mb-8 mt-4 max-w-prose text-lead">
          <T
            vi="Bạn không cần tạo tài khoản để bắt đầu học. Bản Android hiện tải trực tiếp bằng file APK."
            en="You can start learning without an account. The Android version is currently a direct APK download."
          />
        </p>
        <StoreLinks onBlue />
      </div>
    </section>
  );
}
