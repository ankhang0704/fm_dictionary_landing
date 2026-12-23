import { DownloadPlate } from "@/components/DownloadPlate";
import { PageTitle } from "@/components/PageTitle";
import { ReviewSchedule } from "@/components/ReviewSchedule";
import { Shot } from "@/components/Shot";
import { T } from "@/components/T";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/features",
  "Từ điển 33 chủ đề, thẻ ghi nhớ có lịch ôn, quiz, 50 bài kiểm tra và luyện phát âm cho người làm quản lý tòa nhà.",
);

const facts = {
  quiz: [
    {
      vi: "Quiz tự tạo: chọn chủ đề, chọn 5, 10, 20 hoặc 50 câu, rồi chọn kiểu Anh Việt, Việt Anh, Nghe hoặc Hỗn hợp. Đúng 90% là đạt, riêng quiz 5 câu cần đúng 4.",
      en: "Build your own quiz: pick a topic, then 5, 10, 20 or 50 questions, then English to Vietnamese, Vietnamese to English, Listening or Mixed. You pass at 90%, or 4 out of 5 on a five-question quiz.",
    },
    {
      vi: "50 bài kiểm tra bằng tiếng Anh, mỗi bài 20 hoặc 30 câu, mỗi câu 60 giây. Đạt 80% thì bài kế tiếp mở ra.",
      en: "50 tests in English, each with 20 or 30 questions and 60 seconds per question. Score 80% to unlock the next one.",
    },
    {
      vi: "Làm xong bài kiểm tra, bạn xem lại từng câu cùng đáp án đúng.",
      en: "After a test you can review every question with its correct answer.",
    },
  ],
  progress: [
    {
      vi: "Lộ trình chia cả từ điển thành 185 bài ngắn, phần lớn 10 từ mỗi bài.",
      en: "The roadmap splits the whole dictionary into 185 short lessons, almost all with 10 words.",
    },
    {
      vi: "Mục tiêu mỗi ngày là 5, 10, 15 hoặc 20 từ, kèm một lần nhắc học vào giờ bạn chọn.",
      en: "Set a daily goal of 5, 10, 15 or 20 words and one reminder at the time you choose.",
    },
    {
      vi: "Các bậc A1 đến C2 trong app dựa trên số từ bạn đã thuộc. Đây không phải chứng chỉ tiếng Anh.",
      en: "Levels A1 to C2 in the app reflect how many words you have learned. They are not an English certificate.",
    },
  ],
};

function FactList({ items }: { items: { vi: string; en: string }[] }) {
  return (
    <ul className="mt-6 max-w-prose space-y-4">
      {items.map((item) => (
        <li key={item.en} className="border-t-2 border-line pt-4">
          <T {...item} />
        </li>
      ))}
    </ul>
  );
}

const heading = "max-w-[20ch] text-section font-black";
const row = "page grid items-center gap-10 py-12 sm:py-16 lg:gap-24";
const phone = "mx-auto max-w-[17rem] lg:max-w-[19rem]";

export default function FeaturesPage() {
  return (
    <>
      <PageTitle title={<T vi={"Tra, học, kiểm\u00a0tra, rồi nói\u00a0thử"} en="Look up, learn, test, then say it" />}>
        <T
          vi="Tất cả đều dùng chung một bộ 1.847 thuật ngữ quản lý cơ sở vật chất."
          en="Everything works from the same set of 1,847 facility management terms."
        />
      </PageTitle>

      <section className={`${row} lg:grid-cols-[19rem_minmax(0,1fr)]`}>
        <Shot
          name="dictionary"
          vi="Màn hình Từ điển với danh sách chủ đề và tiến độ từng chủ đề"
          en="The Dictionary screen with topics and progress for each"
          priority
          className={`${phone} order-last lg:order-first`}
        />
        <div>
          <h2 className={heading}>
            <T vi="Từ điển theo chủ đề" en="A dictionary sorted by topic" />
          </h2>
          <FactList
            items={[
              {
                vi: "Gõ tiếng Anh hoặc tiếng Việt, kết quả hiện ngay. Tiếng Việt cần gõ đủ dấu.",
                en: "Type English or Vietnamese and results appear as you type. Vietnamese needs its accent marks.",
              },
              {
                vi: "Mỗi thuật ngữ có nghĩa và một câu giải thích bằng tiếng Việt. Phần lớn có phiên âm, trừ một số từ viết tắt và từ ghép.",
                en: "Each term has a meaning and a one-sentence explanation in Vietnamese. Most have a transcription, except some abbreviations and compounds.",
              },
              {
                vi: "Lưu từ cần nhớ vào danh sách riêng để học lại sau.",
                en: "Save words to your own list and study them later.",
              },
            ]}
          />
        </div>
      </section>

      <section className="page py-12 sm:py-16">
        <h2 className={heading}>
          <T vi="Thẻ ghi nhớ có lịch ôn" en="Flashcards with a review schedule" />
        </h2>
        <p className="mb-8 mt-4 max-w-prose">
          <T
            vi="Chạm để lật thẻ, chọn Quên, Nhớ hoặc Dễ. Từ đến hạn sẽ nằm trong mục Ôn tập. Chọn Dễ thì lần ôn tiếp theo cách 7 ngày, hoặc 30 ngày nếu từ đó đã lên tới mức cách 7 ngày."
            en="Tap to flip, then choose Forgot, Remembered or Easy. Words that are due appear in Review. Easy sets the next review 7 days away, or 30 if the word had already reached the 7-day gap."
          />
        </p>
        <ReviewSchedule />
      </section>

      <section className={`${row} lg:grid-cols-[minmax(0,1fr)_19rem]`}>
        <div>
          <h2 className={heading}>
            <T vi="Quiz và bài kiểm tra" en="Quizzes and tests" />
          </h2>
          <FactList items={facts.quiz} />
        </div>
        <Shot
          name="quiz-setup"
          vi="Màn hình tạo quiz: chọn chủ đề, số câu và kiểu câu hỏi"
          en="The quiz screen: choose a topic, number of questions and question type"
          className={phone}
        />
      </section>

      <section className="page py-12 sm:py-16">
        <div className="plate grid gap-10 px-7 py-12 sm:px-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
          <div>
            <h2 className={heading}>
              <T vi="Nói thử và xem máy nghe ra gì" en="Say it and see what was heard" />
            </h2>
            <div className="mt-5 max-w-prose space-y-4">
              <p>
                <T
                  vi="Chạm UK hoặc US để nghe từ bằng giọng đọc có sẵn trên điện thoại. Rồi chạm micro và đọc theo."
                  en="Tap UK or US to hear the word in your phone’s own voice. Then tap the microphone and repeat it."
                />
              </p>
              <p>
                <T
                  vi="App đổi lời bạn nói thành chữ, so với thuật ngữ trên thẻ, rồi tô xanh từ khớp, tô đỏ từ cần nói lại. Từ nào máy không nghe thấy thì không hiện. Điểm này để tham khảo khi luyện tập, chưa phải đánh giá ngữ âm."
                  en="The app turns your speech into text, compares it with the term, and marks the words it heard green for a match or red to try again. Words it did not hear are left out. The score is a practice guide, not a phonetic assessment."
                />
              </p>
              <p>
                <T
                  vi="Chấm điểm cần mạng và tài khoản, vì đoạn ghi âm được gửi tới dịch vụ nhận dạng giọng nói bên ngoài. Nghe từ thì không cần tài khoản."
                  en="Scoring needs a connection and an account, because the recording is sent to an outside speech recognition service. Listening needs no account."
                />
              </p>
            </div>
          </div>
          <Shot
            name="study-card"
            vi="Kết quả luyện phát âm 100% cho cụm từ Design Intent"
            en="A 100% pronunciation result for the term Design Intent"
            className="relative z-10 mx-auto max-w-[16rem]"
          />
        </div>
      </section>

      <section className={`${row} lg:grid-cols-[19rem_minmax(0,1fr)]`}>
        <Shot
          name="learning-stats"
          vi="Màn hình thống kê: từ chưa học, đang học, cần ôn và đã thuộc"
          en="The statistics screen: words not started, learning, due and mastered"
          className={`${phone} order-last lg:order-first`}
        />
        <div>
          <h2 className={heading}>
            <T vi="Biết mình đang ở đâu" en="See where you stand" />
          </h2>
          <FactList items={facts.progress} />
        </div>
      </section>

      <DownloadPlate />
    </>
  );
}
