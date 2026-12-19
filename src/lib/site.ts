export const SITE = {
  name: "Trần Hoàng Vũ",
  kind: "Trung tâm Bồi dưỡng Kiến thức",
  subject: "Bồi dưỡng kiến thức môn Toán THCS",
  tagline: "Toán THCS — dạy thật, hiểu thật.",
  teacher: "Cô Hồ Thị Hoa",
  teacherShort: "Cô Hoa",
  primaryWorkplace: "Trường TH & THCS Hoàng Văn Thụ",
  phone: "0914694426",
  phoneDisplay: "0914 694 426",
  tel: "tel:+84914694426",
  zalo: "https://zalo.me/0914694426",
  addressLine: "Số nhà 65, Thôn Tân An (Thôn 8 cũ), Xã Ea Kiết, Tỉnh Đắk Lắk",
  addressNew: "Số nhà 65, Thôn Tân An, Xã Ea Kiết, Tỉnh Đắk Lắk",
  addressOld: "Số nhà 65, Thôn 8, Xã Ea Kiết, Tỉnh Đắk Lắk",
  maps: "https://maps.app.goo.gl/qykwRStVVPw7TrLz5",
  mapsEmbed:
    "https://maps.google.com/maps?q=12.9222222,108.0299167&hl=vi&z=16&output=embed",
  grades: "6 · 7 · 8 · 9",
} as const;

export const TEACHER_INFO = {
  name: "Cô Hồ Thị Hoa",
  fullName: "Hồ Thị Hoa",
  shortName: "Cô Hoa",
  role: "Giáo viên môn Toán",
  primaryWorkplace: "Trường TH & THCS Hoàng Văn Thụ",
  tutoringPlace: "Trung tâm Bồi dưỡng Kiến thức Trần Hoàng Vũ",
  title: "Giáo viên Toán tại Trường TH & THCS Hoàng Văn Thụ",
  experience:
    "Công tác giảng dạy chính quy tại Trường TH & THCS Hoàng Văn Thụ · Trực tiếp bồi dưỡng ngoài giờ tại Trung tâm Bồi dưỡng Kiến thức Trần Hoàng Vũ (Thôn Tân An / Thôn 8 cũ, Ea Kiết)",
  quote:
    "Với tôi, không có học sinh nào dốt Toán. Chỉ cần tìm đúng phương pháp, kiên nhẫn tháo gỡ từng nút thắt và khơi gợi tư duy, các con đều sẽ yêu thích và làm chủ môn học này.",
  philosophy: [
    {
      title: "Hiểu bản chất, không học vẹt",
      desc: "Đi từ tư duy số học và hình học trực quan, giúp học sinh nắm chắc nguyên lý trước khi áp dụng giải bài.",
    },
    {
      title: "Chữa bài tận tay, rèn tính cẩn thận",
      desc: "Uốn nắn từng bước lập luận, cách trình bày sạch đẹp chuẩn barem để không mất điểm oan trong kỳ thi vào 10.",
    },
    {
      title: "Lộ trình riêng cho từng sức học",
      desc: "Học sinh hổng kiến thức được kiên nhẫn bù nền; học sinh khá giỏi được bồi dưỡng mở rộng dạng chuyên và luyện đề nâng cao.",
    },
  ],
  commitments: [
    "Cô Hồ Thị Hoa trực tiếp giảng dạy 100% tất cả các buổi — không giao lớp cho người khác hay trợ giảng.",
    "Quy mô lớp nhỏ, số lượng học sinh ít tại trung tâm để cô theo sát bài vở từng em.",
    "Báo cáo tiến độ minh bạch sau từng tuần, kết nối trực tiếp giữa phụ huynh và cô giáo.",
  ],
  highlights: [
    { num: "Chính quy", label: "Trường Hoàng Văn Thụ", desc: "Nơi công tác chính của cô" },
    { num: "100%", label: "Cô trực tiếp dạy", desc: "Tại Trung tâm Trần Hoàng Vũ" },
    { num: "Lớp nhỏ", label: "Số lượng ít kèm sát", desc: "Chữa bài tận tay trên lớp" },
    { num: "Lớp 6–9", label: "Bồi dưỡng & Vào 10", desc: "Bám sát chuẩn GDPT mới" },
  ],
} as const;

export const PROGRAMS = [
  {
    id: "lop-6",
    grade: "6",
    title: "Lớp 6",
    kicker: "Nền tảng",
    badge: "Lớp nhỏ 5–8 học sinh",
    body: "Số học, phân số, tỉ lệ và hình học cơ bản. Xây chắc tư duy để các năm sau không bị hổng.",
  },
  {
    id: "lop-7",
    grade: "7",
    title: "Lớp 7",
    kicker: "Tư duy",
    badge: "Kèm sát từng bài",
    body: "Số hữu tỉ, đại số, đường thẳng song song và tam giác. Rèn lập luận, không học vẹt.",
  },
  {
    id: "lop-8",
    grade: "8",
    title: "Lớp 8",
    kicker: "Bứt phá",
    badge: "Đang nhận học sinh",
    body: "Đa thức, phương trình, tứ giác, định lý Thalès. Chữa từng bước, trình bày sạch.",
  },
  {
    id: "lop-9",
    grade: "9",
    title: "Lớp 9",
    kicker: "Về đích",
    badge: "Kèm sát từng bài",
    body: "Hàm số, hệ thức lượng, đường tròn. Bám chương trình, nhắm thẳng kỳ thi vào 10.",
  },
  {
    id: "hsg",
    grade: "HSG",
    title: "Học sinh giỏi",
    kicker: "Nâng cao",
    badge: "Lớp nhỏ 5–8 học sinh",
    body: "Dạng chuyên, mẹo giải nhanh, luyện đề HSG cấp trường và cấp huyện theo sức từng em.",
  },
  {
    id: "vao-10",
    grade: "10",
    title: "Luyện thi vào 10",
    kicker: "Đề thật",
    badge: "Luyện đề chuyên sâu",
    body: "Ôn theo chuyên đề, giải đề minh họa và đề các năm. Kỹ năng trình bày để không mất điểm oan.",
  },
] as const;

export const SCHEDULE_NOTE = {
  title: "Lịch học các khối lớp",
  status: "Công bố khi xếp lớp",
  description:
    "Thời khóa biểu cụ thể sẽ được cô Hoa thống nhất và thông báo trực tiếp tới phụ huynh sau khi chốt danh sách học sinh từng khối (Lớp 6, 7, 8, 9 & Luyện thi vào 10).",
  flexibility:
    "Giờ học được bố trí linh hoạt ngoài giờ chính khóa, tạo điều kiện thuận lợi nhất cho việc học tập và đưa đón của phụ huynh.",
} as const;

export const HOURS = [
  { day: "Lịch học dự kiến", time: "Sẽ công bố chi tiết sau khi xếp lớp" },
] as const;

export const FAQS = [
  {
    q: "Lớp đông không cô?",
    a: "Lớp nhỏ. Cô Hoa kèm sát từng em, chữa bài tại chỗ, phụ huynh nắm được tiến độ sau mỗi tuần.",
  },
  {
    q: "Có học thử không?",
    a: "Có. Gọi hoặc nhắn Zalo để xếp một buổi phù hợp lớp của con. Học phí và lịch cụ thể cô tư vấn trực tiếp.",
  },
  {
    q: "Học phí tính thế nào?",
    a: "Theo lớp và theo số buổi trong tháng. Không thu phí ẩn. Liên hệ cô Hoa để nghe mức phù hợp với con.",
  },
  {
    q: "Con yếu Toán từ trước thì sao?",
    a: "Bắt đầu từ chỗ đang hổng, không nhảy cóc. Mục tiêu trước hết là hiểu — điểm số sẽ theo sau.",
  },
] as const;

export const PROBLEMS = [
  // Lớp 6 (5 câu)
  {
    grade: "Lớp 6",
    prompt: "Tính giá trị của biểu thức",
    latex: "2/3 + 5/6",
    hint: "Quy đồng mẫu số 6.",
    answer: "3/2  (hay 1,5)",
    acceptedAnswers: ["3/2", "1.5", "1,5", "9/6"],
  },
  {
    grade: "Lớp 6",
    prompt: "Tìm số tự nhiên x biết",
    latex: "3x + 4 = 19",
    hint: "Lấy 19 trừ 4 rồi chia cho 3.",
    answer: "x = 5",
    acceptedAnswers: ["5", "x=5"],
  },
  {
    grade: "Lớp 6",
    prompt: "Tính nhanh",
    latex: "25 × 17 × 4",
    hint: "Nhóm 25 × 4 = 100 trước khi nhân với 17.",
    answer: "1700",
    acceptedAnswers: ["1700", "1.700", "1,700"],
  },
  {
    grade: "Lớp 6",
    prompt: "Tìm ước chung lớn nhất ƯCLN(18, 24)",
    latex: "ƯCLN(18, 24) = ?",
    hint: "Số lớn nhất cùng chia hết cả 18 và 24.",
    answer: "6",
    acceptedAnswers: ["6"],
  },
  {
    grade: "Lớp 6",
    prompt: "Tính chu vi hình chữ nhật có chiều dài 8 cm, rộng 5 cm",
    latex: "P = (8 + 5) × 2",
    hint: "Chu vi = (dài + rộng) × 2.",
    answer: "26 cm",
    acceptedAnswers: ["26", "26cm"],
  },

  // Lớp 7 (5 câu)
  {
    grade: "Lớp 7",
    prompt: "Giải phương trình",
    latex: "2x − 5 = 11",
    hint: "Chuyển vế, đổi dấu, rồi chia hai vế cho 2.",
    answer: "x = 8",
    acceptedAnswers: ["8", "x=8"],
  },
  {
    grade: "Lớp 7",
    prompt: "Tính giá trị biểu thức",
    latex: "(-3)² + 2³",
    hint: "(-3)² = 9 và 2³ = 8.",
    answer: "17",
    acceptedAnswers: ["17"],
  },
  {
    grade: "Lớp 7",
    prompt: "Tìm x trong tỉ lệ thức",
    latex: "x / 6 = 5 / 3",
    hint: "Nhân chéo: 3x = 6 × 5.",
    answer: "x = 10",
    acceptedAnswers: ["10", "x=10"],
  },
  {
    grade: "Lớp 7",
    prompt: "Tam giác ABC có góc A = 50°, góc B = 60°. Tính góc C",
    latex: "Â + B̂ + Ĉ = 180°",
    hint: "Tổng ba góc trong một tam giác luôn bằng 180°.",
    answer: "70°",
    acceptedAnswers: ["70", "70°", "70do"],
  },
  {
    grade: "Lớp 7",
    prompt: "Tính giá trị tuyệt đối",
    latex: "|−12| + |5 − 9|",
    hint: "Giá trị tuyệt đối của một số âm là số đối dương của nó.",
    answer: "16",
    acceptedAnswers: ["16"],
  },

  // Lớp 8 (5 câu)
  {
    grade: "Lớp 8",
    prompt: "Rút gọn",
    latex: "(x + 1)(x − 1)",
    hint: "Hằng đẳng thức (a + b)(a − b) = a² − b².",
    answer: "x² − 1",
    acceptedAnswers: ["x^2-1", "x²-1", "x2-1"],
  },
  {
    grade: "Lớp 8",
    prompt: "Phân tích đa thức thành nhân tử",
    latex: "x² − 9",
    hint: "Áp dụng hiệu hai bình phương a² − b².",
    answer: "(x − 3)(x + 3)",
    acceptedAnswers: ["(x-3)(x+3)", "(x+3)(x-3)"],
  },
  {
    grade: "Lớp 8",
    prompt: "Tính nhanh không dùng máy tính",
    latex: "101² − 1",
    hint: "Dùng hằng đẳng thức a² − b² = (a − b)(a + b).",
    answer: "10200",
    acceptedAnswers: ["10200", "10.200", "10,200"],
  },
  {
    grade: "Lớp 8",
    prompt: "Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tính cạnh huyền",
    latex: "c² = 6² + 8²",
    hint: "Áp dụng định lý Pythagore.",
    answer: "10 cm",
    acceptedAnswers: ["10", "10cm"],
  },
  {
    grade: "Lớp 8",
    prompt: "Giải phương trình bậc nhất",
    latex: "4(x − 2) = 12",
    hint: "Chia hai vế cho 4 trước, rồi cộng thêm 2.",
    answer: "x = 5",
    acceptedAnswers: ["5", "x=5"],
  },

  // Lớp 9 (5 câu)
  {
    grade: "Lớp 9",
    prompt: "Cho f(x) = 2x − 3. Tính",
    latex: "f(5)",
    hint: "Thay x = 5 vào công thức hàm số.",
    answer: "f(5) = 7",
    acceptedAnswers: ["7", "f(5)=7"],
  },
  {
    grade: "Lớp 9",
    prompt: "Tính giá trị của căn thức",
    latex: "√49 + √16",
    hint: "Tính từng căn bậc hai rồi cộng lại.",
    answer: "11",
    acceptedAnswers: ["11"],
  },
  {
    grade: "Lớp 9",
    prompt: "Giải phương trình chứa căn",
    latex: "√(x − 2) = 3",
    hint: "Bình phương hai vế (với điều kiện x ≥ 2).",
    answer: "x = 11",
    acceptedAnswers: ["11", "x=11"],
  },
  {
    grade: "Lớp 9",
    prompt: "Cho sin α = 3/5 (góc nhọn). Tính cos α",
    latex: "sin²α + cos²α = 1",
    hint: "cos²α = 1 − (3/5)² = 16/25.",
    answer: "4/5  (hay 0,8)",
    acceptedAnswers: ["4/5", "0.8", "0,8"],
  },
  {
    grade: "Lớp 9",
    prompt: "Đường tròn tâm O bán kính R = 5 cm có đường kính bằng bao nhiêu?",
    latex: "d = 2R",
    hint: "Đường kính gấp đôi bán kính.",
    answer: "10 cm",
    acceptedAnswers: ["10", "10cm"],
  },

  // Vào 10 (5 câu)
  {
    grade: "Vào 10",
    prompt: "Tìm tổng hai nghiệm của phương trình",
    latex: "x² − 7x + 10 = 0",
    hint: "Áp dụng định lý Vi-ét: x₁ + x₂ = −b/a.",
    answer: "7",
    acceptedAnswers: ["7", "x1+x2=7"],
  },
  {
    grade: "Vào 10",
    prompt: "Tìm m để đường thẳng y = (m − 1)x + 3 song song với y = 2x − 5",
    latex: "m − 1 = 2",
    hint: "Hai đường thẳng song song khi hệ số góc bằng nhau (a = a') và tung độ gốc khác nhau.",
    answer: "m = 3",
    acceptedAnswers: ["3", "m=3"],
  },
  {
    grade: "Vào 10",
    prompt: "Tìm tích hai nghiệm của phương trình",
    latex: "2x² − 5x − 6 = 0",
    hint: "Theo hệ thức Vi-ét: x₁ · x₂ = c/a.",
    answer: "−3",
    acceptedAnswers: ["-3", "x1*x2=-3", "x1x2=-3"],
  },
  {
    grade: "Vào 10",
    prompt: "Tìm điều kiện xác định của biểu thức",
    latex: "√(2x − 6)",
    hint: "Biểu thức dưới dấu căn bậc hai phải lớn hơn hoặc bằng 0.",
    answer: "x ≥ 3",
    acceptedAnswers: ["x>=3", "x≥3"],
  },
  {
    grade: "Vào 10",
    prompt: "Tứ giác ABCD nội tiếp đường tròn có góc A = 75°. Tính góc đối C",
    latex: "Â + Ĉ = 180°",
    hint: "Tổng hai góc đối của tứ giác nội tiếp luôn bằng 180°.",
    answer: "105°",
    acceptedAnswers: ["105", "105°", "105do"],
  },

  // Đố vui & Mẹo tính nhanh (5 câu)
  {
    grade: "Đố vui",
    prompt: "Tính nhẩm cực nhanh",
    latex: "35 × 35 = ?",
    hint: "Mẹo bình phương số tận cùng là 5: lấy 3 × (3 + 1) = 12, rồi ghép thêm 25 vào sau.",
    answer: "1225",
    acceptedAnswers: ["1225", "1.225", "1,225"],
  },
  {
    grade: "Đố vui",
    prompt: "Đố vui tư duy: Cả gà và chó có tất cả 10 con và 28 chân. Hỏi có mấy con chó?",
    latex: "Gà + Chó = 10 · Tổng chân = 28",
    hint: "Giả sử cả 10 con đều là gà thì có 20 chân. Số chân dư ra (8 chân) chia cho 2 chính là số chó.",
    answer: "4 con chó",
    acceptedAnswers: ["4", "4con", "4concho"],
  },
  {
    grade: "Đố vui",
    prompt: "Mẹo nhân nhẩm với 11",
    latex: "43 × 11 = ?",
    hint: "Tách 4 và 3 ra hai bên, lấy 4 + 3 = 7 đặt vào giữa.",
    answer: "473",
    acceptedAnswers: ["473"],
  },
  {
    grade: "Đố vui",
    prompt: "Đố vui: Một quyển sách giá 10.000đ và cái bút. Sách đắt hơn bút 8.000đ. Hỏi cái bút giá bao nhiêu?",
    latex: "Sách + Bút = 10.000đ · Sách − Bút = 8.000đ",
    hint: "Cẩn thận bẫy 2.000đ! Tìm hai số biết tổng là 10.000 và hiệu là 8.000.",
    answer: "1.000đ",
    acceptedAnswers: ["1000", "1.000", "1,000", "1000d", "1.000d"],
  },
  {
    grade: "Đố vui",
    prompt: "Tìm số tiếp theo trong dãy số",
    latex: "2, 6, 12, 20, 30, ?",
    hint: "Quan sát hiệu hai số liên tiếp: +4, +6, +8, +10...",
    answer: "42",
    acceptedAnswers: ["42"],
  },
] as const;

export const MINI_TEST_QUESTIONS = [
  {
    id: "so-hoc",
    topic: "Số học & Phân số",
    question: "Kết quả của phép tính 3/4 − 1/2 là:",
    options: ["1/4", "2/2", "1/2", "1/6"],
    correctIndex: 0,
  },
  {
    id: "dai-so",
    topic: "Đại số & Phương trình",
    question: "Giá trị của x thỏa mãn 3x − 7 = 8 là:",
    options: ["x = 1/3", "x = 5", "x = 15", "x = 3"],
    correctIndex: 1,
  },
  {
    id: "hinh-hoc",
    topic: "Hình học THCS",
    question: "Tam giác có hai góc bằng 45° và 55°. Góc còn lại bằng:",
    options: ["90°", "100°", "80°", "70°"],
    correctIndex: 2,
  },
  {
    id: "tu-duy",
    topic: "Tư duy & Hằng đẳng thức",
    question: "Biểu thức (x − 2)² bằng:",
    options: ["x² − 4", "x² − 2x + 4", "x² + 4x + 4", "x² − 4x + 4"],
    correctIndex: 3,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Con từ sợ môn Toán lớp 6, hay tính nhầm phân số, sau 2 tháng học cô Hoa đã tự tin làm bài kiểm tra đạt 8.5 điểm.",
    author: "Chị Hương",
    context: "Phụ huynh học sinh lớp 6 · Ea Kiết",
  },
  {
    quote:
      "Lớp nhỏ nên cô ngồi cạnh chữa từng lỗi trình bày. Nhờ cô rèn kỹ từng bước mà con thi vào lớp 10 đạt nguyện vọng 1.",
    author: "Anh Minh",
    context: "Phụ huynh học sinh lớp 9 · Trường Hoàng Văn Thụ",
  },
  {
    quote:
      "Cô giảng rất kiên nhẫn, phần nào hổng cô cho làm lại từ gốc chứ không chạy theo bài khó. Giờ con đã chủ động tự làm bài tập về nhà.",
    author: "Cô Lan",
    context: "Phụ huynh học sinh lớp 8 · Thôn Tân An",
  },
] as const;

export const LEARNING_GOALS = [
  { id: "lay-goc", label: "Lấy lại căn bản, bù hổng kiến thức" },
  { id: "nang-cao", label: "Nâng cao điểm số trên lớp (8–9+)" },
  { id: "vao-10", label: "Luyện thi tuyển sinh vào lớp 10" },
  { id: "hsg", label: "Bồi dưỡng Học sinh giỏi (HSG)" },
] as const;

export const TIME_PREFERENCES = [
  { id: "toi-trong-tuan", label: "Tối trong tuần (sau giờ học chính khóa)" },
  { id: "cuoi-tuan", label: "Cuối tuần (Thứ 7 / Chủ nhật)" },
  { id: "linh-hoat", label: "Linh hoạt theo lịch xếp chung của lớp" },
] as const;

export function composeMessage(input: {
  parent: string;
  student: string;
  program: string;
  goal?: string;
  timeSlot?: string;
  phone: string;
  note: string;
}) {
  const lines = [
    `Dạ cô Hoa, em muốn đăng ký học Toán tại Trung tâm Trần Hoàng Vũ.`,
    input.student ? `Học sinh: ${input.student}.` : "",
    input.program ? `Khóa học: ${input.program}.` : "",
    input.goal ? `Mục tiêu: ${input.goal}.` : "",
    input.timeSlot ? `Thời gian mong muốn: ${input.timeSlot}.` : "",
    input.parent ? `Phụ huynh: ${input.parent}.` : "",
    input.phone ? `SĐT: ${input.phone}.` : "",
    input.note ? `Ghi chú: ${input.note}.` : "",
  ].filter(Boolean);
  return lines.join(" ");
}
