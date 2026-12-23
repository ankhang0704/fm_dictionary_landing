import { T } from "@/components/T";

const gaps = [1, 3, 7, 30];
const total = gaps.reduce((sum, days) => sum + days, 0);

/** The app's real review gaps after each "Nhớ" tap, wider for longer gaps. */
export function ReviewSchedule() {
  return (
    <figure>
      <ol className="flex h-24 gap-1.5 sm:h-28">
        {gaps.map((days, i) => (
          <li
            key={days}
            style={{ flexGrow: days, flexBasis: 0, minWidth: `${3.75 + i * 0.6}rem` }}
            className="flex items-end rounded-plate bg-sign p-2.5 text-white"
          >
            <span className="font-extrabold leading-none">
              <span className="block text-2xl sm:text-3xl">{days}</span>
              <span className="text-sm font-semibold sm:text-base">
                <T vi="ngày" en={days === 1 ? "day" : "days"} />
              </span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-[0.9375rem] text-quiet">
        <T
          vi={`Bấm Nhớ bốn lần liên tiếp thì lần ôn tiếp theo cách 1, 3, 7 rồi 30 ngày, tổng cộng ${total} ngày. Bấm Quên thì từ đó quay lại sau 10 phút.`}
          en={`Tap Remembered four times in a row and the next reviews come after 1, 3, 7, then 30 days, ${total} days in all. Tap Forgot and the word returns in 10 minutes.`}
        />
      </figcaption>
    </figure>
  );
}
