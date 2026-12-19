import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { MINI_TEST_QUESTIONS, PROBLEMS } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const GRADE_FILTERS = [
  "Tất cả",
  "Lớp 6",
  "Lớp 7",
  "Lớp 8",
  "Lớp 9",
  "Vào 10",
  "Đố vui",
] as const;

function normalizeAnswer(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, "").replace(/−/g, "-");
}

function getDailyProblemIndex(length: number) {
  const d = new Date();
  const seed = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
  return seed % length;
}

export function TodayProblem({
  onGoEnroll,
}: {
  onGoEnroll?: (note?: string) => void;
}) {
  const [mode, setMode] = useState<"quiz" | "test">("quiz");
  const [gradeFilter, setGradeFilter] =
    useState<(typeof GRADE_FILTERS)[number]>("Tất cả");
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [checkResult, setCheckResult] = useState<"correct" | "wrong" | null>(
    null,
  );

  // Mini Test 1 phút state
  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  const filteredProblems = useMemo(
    () =>
      gradeFilter === "Tất cả"
        ? PROBLEMS
        : PROBLEMS.filter((p) => p.grade === gradeFilter),
    [gradeFilter],
  );

  useEffect(() => {
    setIndex(getDailyProblemIndex(PROBLEMS.length));
  }, []);

  const problem = filteredProblems[index % filteredProblems.length]!;

  function handleSelectGrade(grade: (typeof GRADE_FILTERS)[number]) {
    setGradeFilter(grade);
    setIndex(0);
    setShow(false);
    setUserAnswer("");
    setCheckResult(null);
  }

  function handleCheck(e: FormEvent) {
    e.preventDefault();
    const normalized = normalizeAnswer(userAnswer);
    if (!normalized) return;
    const isCorrect = problem.acceptedAnswers.some(
      (ans) => normalizeAnswer(ans) === normalized,
    );
    setCheckResult(isCorrect ? "correct" : "wrong");
  }

  function handleNext() {
    setShow(false);
    setUserAnswer("");
    setCheckResult(null);
    setIndex((i) => (i + 1) % filteredProblems.length);
  }

  const testScore = MINI_TEST_QUESTIONS.reduce(
    (sum, q) => (testAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  const weakTopics = MINI_TEST_QUESTIONS.filter(
    (q) => testAnswers[q.id] !== q.correctIndex,
  ).map((q) => q.topic);

  function getTestAdvice() {
    if (testScore === MINI_TEST_QUESTIONS.length) {
      return {
        level: "Nền tảng vững — Sẵn sàng bứt phá",
        desc: "Con nắm chắc cả Số học, Đại số và Hình học cơ bản. Phù hợp với lộ trình nâng cao điểm 8–9+, bồi dưỡng HSG hoặc luyện đề vào 10.",
      };
    }
    if (testScore >= 2) {
      return {
        level: "Mức trung bình khá — Cần củng cố phần còn hổng",
        desc: `Con đã có nền tảng cơ bản, nên tập trung ôn chắc lại: ${weakTopics.join(", ")}.`,
      };
    }
    return {
      level: "Cần lấy lại gốc từ đầu",
      desc: `Con đang hổng khá nhiều ở phần: ${weakTopics.join(", ")}. Nên xếp lớp nhỏ để cô Hoa kèm sát và bù nền từng bước.`,
    };
  }

  return (
    <section id="cau-hoi" className="bg-navy-deep text-cream scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-stretch gap-0 lg:grid-cols-2">
        <div className="relative min-h-64 overflow-hidden">
          <img
            src="/images/chalkboard.webp"
            alt="Bảng xanh với hình học compass"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-deep/35" />
        </div>
        <div className="px-4 py-12 sm:px-10 sm:py-16">
          {/* Chế độ: Luyện Toán vs Mini Test 1 phút */}
          <div className="inline-flex rounded-xl bg-navy/90 p-1 border border-line mb-5">
            <button
              type="button"
              onClick={() => setMode("quiz")}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                mode === "quiz"
                  ? "bg-gold text-navy-deep shadow-sm"
                  : "text-chalk hover:text-cream",
              )}
            >
              <Sparkles className="size-3.5" />
              Luyện Toán theo lớp
            </button>
            <button
              type="button"
              onClick={() => setMode("test")}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                mode === "test"
                  ? "bg-gold text-navy-deep shadow-sm"
                  : "text-chalk hover:text-cream",
              )}
            >
              <ClipboardCheck className="size-3.5" />
              Mini Test 1 phút
            </button>
          </div>

          {mode === "quiz" ? (
            <>
              <div
                className="flex flex-wrap gap-1.5 mb-4"
                role="tablist"
                aria-label="Chọn khối lớp luyện tập"
              >
                {GRADE_FILTERS.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    role="tab"
                    aria-selected={gradeFilter === grade}
                    onClick={() => handleSelectGrade(grade)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold transition-colors border",
                      gradeFilter === grade
                        ? "bg-gold text-navy-deep border-gold"
                        : "bg-navy/70 text-chalk border-line hover:border-gold/50 hover:text-cream",
                    )}
                  >
                    {grade}
                  </button>
                ))}
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
                Góc luyện Toán cùng Cô Hoa · {problem.grade}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                {problem.prompt}
              </h2>
              <p className="mt-6 font-display text-2xl text-gold-soft sm:text-3xl">
                {problem.latex}
              </p>
              <p className="mt-4 text-sm text-chalk">Gợi ý: {problem.hint}</p>

              <form onSubmit={handleCheck} className="mt-5 flex gap-2">
                <Input
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    if (checkResult) setCheckResult(null);
                  }}
                  placeholder="Nhập đáp án của con (vd: 8, 3/2...)"
                  aria-label="Nhập đáp án"
                  className="bg-navy/80 text-cream placeholder:text-chalk/60 border-line focus-visible:ring-gold"
                />
                <Button
                  type="submit"
                  variant="cream"
                  size="md"
                  className="shrink-0 font-semibold"
                  disabled={!userAnswer.trim()}
                >
                  Kiểm tra
                </Button>
              </form>

              {checkResult && (
                <div
                  className={cn(
                    "mt-3 flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium animate-in fade-in duration-200",
                    checkResult === "correct"
                      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                      : "bg-red-500/20 text-red-200 border border-red-400/40",
                  )}
                  aria-live="polite"
                >
                  {checkResult === "correct" ? (
                    <>
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                      <span>Chính xác! Con làm rất tốt!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-4 shrink-0 text-red-400" />
                      <span>
                        Chưa đúng rồi, con xem lại gợi ý hoặc bấm Xem đáp án nhé.
                      </span>
                    </>
                  )}
                </div>
              )}

              <div
                className="mt-4 min-h-14 rounded-xl bg-navy/90 p-4 text-base border border-line transition-all duration-300"
                aria-live="polite"
              >
                {show ? (
                  <div className="flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200">
                    <span className="text-gold-soft">✦</span>
                    <span>
                      Đáp án:{" "}
                      <strong className="text-gold-soft font-bold text-lg">
                        {problem.answer}
                      </strong>
                    </span>
                  </div>
                ) : (
                  <span className="text-chalk/80 italic text-sm">
                    Ẩn đáp án — thử nháp ra giấy rồi kiểm tra nhé!
                  </span>
                )}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant="gold"
                  size="sm"
                  type="button"
                  className="group shadow-md hover:scale-105 transition-all"
                  onClick={() => setShow((v) => !v)}
                >
                  {show ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4 group-hover:scale-110 transition-transform" />
                  )}
                  {show ? "Ẩn đáp án" : "Xem đáp án"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  className="group text-cream hover:text-gold-soft hover:bg-navy/60 transition-all"
                  onClick={handleNext}
                >
                  <RefreshCw className="size-4 group-hover:rotate-180 transition-transform duration-500" />
                  Câu khác
                </Button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
                  Đánh giá nhanh trong 1 phút
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                  Kiểm tra 4 kỹ năng Toán THCS cốt lõi
                </h2>
              </div>

              <div className="space-y-3">
                {MINI_TEST_QUESTIONS.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl bg-navy/75 p-3.5 border border-line"
                  >
                    <p className="text-xs font-semibold text-gold-soft">
                      Câu {idx + 1} · {q.topic}
                    </p>
                    <p className="mt-1 text-sm font-medium text-cream">
                      {q.question}
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = testAnswers[q.id] === optIdx;
                        const isRight = q.correctIndex === optIdx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={testSubmitted}
                            onClick={() =>
                              setTestAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={cn(
                              "rounded-lg px-3 py-2 text-left text-xs font-medium border transition-colors",
                              testSubmitted && isRight
                                ? "bg-emerald-500/25 border-emerald-400 text-emerald-100"
                                : testSubmitted && isSelected && !isRight
                                  ? "bg-red-500/25 border-red-400 text-red-100"
                                  : isSelected
                                    ? "bg-gold text-navy-deep border-gold font-semibold"
                                    : "bg-navy-deep/70 text-chalk border-line hover:border-gold/50",
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {testSubmitted ? (
                <div className="rounded-xl bg-navy/95 p-4 border border-gold/40 space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gold-soft">
                      Kết quả: {testScore}/{MINI_TEST_QUESTIONS.length} câu đúng
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setTestAnswers({});
                        setTestSubmitted(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-chalk hover:text-cream"
                    >
                      <RotateCcw className="size-3.5" />
                      Làm lại
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-cream">
                    {getTestAdvice().level}
                  </p>
                  <p className="text-xs leading-relaxed text-chalk">
                    {getTestAdvice().desc}
                  </p>
                  {onGoEnroll && (
                    <Button
                      type="button"
                      variant="gold"
                      size="sm"
                      onClick={() =>
                        onGoEnroll(
                          `Mini Test đạt ${testScore}/${MINI_TEST_QUESTIONS.length} (${getTestAdvice().level})`,
                        )
                      }
                    >
                      Đăng ký tư vấn lộ trình phù hợp
                      <ArrowRight className="size-4" />
                    </Button>
                  )}
                </div>
              ) : (
                <Button
                  type="button"
                  variant="gold"
                  size="md"
                  disabled={
                    Object.keys(testAnswers).length < MINI_TEST_QUESTIONS.length
                  }
                  onClick={() => setTestSubmitted(true)}
                  className="w-full sm:w-auto font-semibold"
                >
                  Xem kết quả &amp; Gợi ý lớp học (
                  {Object.keys(testAnswers).length}/{MINI_TEST_QUESTIONS.length})
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
