import { Download } from "lucide-react";
import { AppleIcon } from "@/components/AppleIcon";
import { T } from "@/components/T";
import { ANDROID_APK_URL, APP_STORE_URL } from "@/lib/site";

export function StoreLinks({ onBlue = false }: { onBlue?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`button ${onBlue ? "button-white" : "button-sign"}`}
      >
        <AppleIcon className="-mt-1 h-5 w-5 shrink-0 fill-current" />
        <T vi="Tải trên App Store" en="Get it on the App Store" />
      </a>
      <a
        href={ANDROID_APK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`button ${onBlue ? "button-outline" : "bg-tint text-sign hover:bg-line"}`}
      >
        <Download aria-hidden className="-mt-0.5 h-5 w-5 shrink-0" />
        <T vi="Tải APK cho Android" en="Download Android APK" />
      </a>
    </div>
  );
}
