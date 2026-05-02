export type QuizQuestion = {
  id: string;
  text: string;
  /** Đáp án đúng: true = Đúng, false = Sai */
  correctAnswer: boolean;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: '1',
    text: 'Môn Lập Trình Đa nền tảng có lịch học vào sáng thứ hai.',
    correctAnswer: true,
  },
  {
    id: '2',
    text: 'Môn Lập Trình Đa nền tảng có 2 tín chỉ.',
    correctAnswer: true,
  },
  {
    id: '3',
    text: 'Môn Lập Trình Đa nền tảng học từ tiết 1 đến tiết 5.',
    correctAnswer: false,
  },
  {
    id: '4',
    text: 'Môn Lập Trình Đa nền tảng do thầy Ngô Lê Quân dạy.',
    correctAnswer: true,
  },
  {
    id: '5',
    text: 'Môn Lập Trình Đa nền tảng có 3 tín chỉ chỉ.',
    correctAnswer: false,
  },
  {
    id: '6',
    text: 'Trường Việt - Hàn là trường công lập lập.',
    correctAnswer: true,
  },
  {
    id: '7',
    text: 'Môn Lập Trình Đa nền tảng không có thi cuối kỳ.',
    correctAnswer: false,
  },
  {
    id: '8',
    text: 'VKU number one .',
    correctAnswer: true,
  },
];
