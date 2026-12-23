import Link from "next/link";
import { DownloadPlate } from "@/components/DownloadPlate";
import { ReviewSchedule } from "@/components/ReviewSchedule";
import { Shot } from "@/components/Shot";
import { StoreLinks } from "@/components/StoreLinks";
import { T } from "@/components/T";
import { TermLookup } from "@/components/TermLookup";
import { TopicDirectory } from "@/components/TopicDirectory";

const withoutNetwork = [
  { vi: "Tra từ, xem nghĩa và phiên âm", en: "Looking up words, meanings and transcriptions" },
  { vi: "Thẻ ghi nhớ và lịch ôn tập", en: "Flashcards and the review schedule" },
  { vi: "Quiz và 50 bài kiểm tra", en: "Quizzes and the 50 tests" },
  { vi: "Từ đã lưu, lộ trình, nhắc học hằng ngày", en: "Saved words, the roadmap and daily reminders" },
];

const withNetwork = [
  { vi: "Chấm điểm phát âm", en: "Pronunciation scoring" },
  { vi: "Đồng bộ tiến độ giữa các máy", en: "Syncing progress between devices" },
  { vi: "Nhóm học và bảng xếp hạng", en: "Study groups and leaderboards" },
  { vi: "Tải bản từ vựng mới", en: "Downloading new vocabulary" },
];

export default function HomePage() {
  return (
    <>
      <section className="on-blue overflow-hidden bg-sign">
        <div className="page grid gap-x-16 pb-10 pt-12 sm:pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="max-w-[46rem]">
            <h1 className="text-display font-black">
              <T vi={"Từ điển Anh\u00a0Việt cho nghề quản\u00a0lý tòa\u00a0nhà"} en="An English and Vietnamese dictionary for facility management" />
            </h1>
            <p className="mb-7 mt-4 max-w-[38rem] text-lead">
              <T
                vi="1.847 thuật ngữ quản lý cơ sở vật chất, kèm nghĩa và lời giải thích bằng tiếng Việt. Tra nhanh khi làm việc, học lại khi rảnh."
                en="1,847 facility management terms, each with its meaning and a short explanation in Vietnamese. Look one up on the job, learn it later."
              />
            </p>
            <TermLookup />
            <div className="mt-8">
              <StoreLinks onBlue />
            </div>
          </div>
          <div className="relative z-10 hidden lg:block">
            <div className="absolute inset-x-0 top-6">
              <Shot
                name="dictionary"
                vi="Màn hình Từ điển trong app: 1847 từ, 33 chủ đề"
                en="The app's Dictionary screen: 1847 words in 33 topics"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page pt-20 sm:pt-28">
        <h2 className="max-w-[20ch] text-section font-black">
          <T vi={"33 chủ đề, từ quầy lễ\u00a0tân đến phòng\u00a0điện"} en="33 topics, from the front desk to the switch room" />
        </h2>
        <p className="mb-8 mt-3 max-w-prose text-lead text-quiet">
          <T
            vi="Con số bên phải là số thuật ngữ của chủ đề đó. Chọn một dòng để xem vài từ trong đó."
            en="The number on the right is how many terms the topic holds. Pick a line to see a few of them."
          />
        </p>
        <TopicDirectory />
      </section>

      <section className="page grid items-center gap-12 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-24">
        <div>
          <h2 className="max-w-[18ch] text-section font-black">
            <T vi="Từ nào chưa thuộc, app nhắc lại sớm hơn" en="Words you miss come back sooner" />
          </h2>
          <p className="mb-8 mt-3 max-w-prose text-lead text-quiet">
            <T
              vi="Lật thẻ, xem nghĩa rồi chọn Quên, Nhớ hoặc Dễ. App hẹn ngày ôn theo lựa chọn đó."
              en="Flip the card, check the meaning, then choose Forgot, Remembered or Easy. The app sets the next review from your choice."
            />
          </p>
          <ReviewSchedule />
          <p className="mt-8">
            <Link href="/features" className="link">
              <T vi="Xem các cách học khác" en="See the other ways to study" />
            </Link>
          </p>
        </div>
        <Shot
          name="learning-stats"
          vi="Màn hình thống kê: số từ chưa học, đang học, cần ôn và đã thuộc"
          en="The statistics screen: words not started, learning, due for review and mastered"
          className="mx-auto max-w-[19rem]"
        />
      </section>

      <section className="page pt-20 sm:pt-28">
        <h2 className="max-w-[20ch] text-section font-black">
          <T vi={"Dưới tầng\u00a0hầm mất\u00a0sóng vẫn tra\u00a0được"} en="Works in the basement, where the signal doesn’t" />
        </h2>
        <p className="mb-8 mt-3 max-w-prose text-lead text-quiet">
          <T
            vi="Bộ từ vựng nằm sẵn trong máy. Một số phần khác cần mạng và tài khoản."
            en="The vocabulary is stored on your phone. A few other parts need a connection and an account."
          />
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-panel bg-tint p-7 sm:p-10">
            <h3 className="text-2xl font-extrabold">
              <T vi="Không cần mạng" en="No connection needed" />
            </h3>
            <ul className="mt-5 space-y-3 text-lg">
              {withoutNetwork.map((item) => (
                <li key={item.en} className="border-t border-line pt-3">
                  <T {...item} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel border-2 border-line p-7 sm:p-10">
            <h3 className="text-2xl font-extrabold">
              <T vi="Cần mạng và đăng nhập" en="Needs a connection and sign-in" />
            </h3>
            <ul className="mt-5 space-y-3 text-lg">
              {withNetwork.map((item) => (
                <li key={item.en} className="border-t border-line pt-3">
                  <T {...item} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DownloadPlate />
    </>
  );
}
