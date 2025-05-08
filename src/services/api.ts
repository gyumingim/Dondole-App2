
// Mock API service for React Native

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock user data
const users = [
  { id: '1', username: 'user1', password: 'password1', userType: 'user' },
  { id: '2', username: 'guardian1', password: 'password1', userType: 'guardian' },
];

// Mock financial data
const financialData = {
  balance: 50423,
  expenses: [
    { id: '1', title: '점심 식사', amount: 12000, date: '2023-11-10', category: '식비' },
    { id: '2', title: '교통비', amount: 4000, date: '2023-11-10', category: '교통' },
    { id: '3', title: '옷 구매', amount: 50000, date: '2023-11-08', category: '쇼핑' },
  ],
  incomes: [
    { id: '1', title: '월급', amount: 1200000, date: '2023-11-01', category: '급여' },
    { id: '2', title: '용돈', amount: 50000, date: '2023-11-05', category: '기타' },
  ]
};

// Mock quiz data
const quizzes = [
  {
    id: '1',
    question: '3000원만 남았는데 4000원짜리 장난감을 사고 싶어요. 어떻게 하는게 좋을까요?',
    options: [
      '그냥 구매 한다.',
      '내일 다시 생각해본다.',
      '친구에게 돈을 빌린다.',
      '엄마 몰래 구매한다.'
    ],
    correctAnswer: 2
  },
  {
    id: '2',
    question: '용돈을 어떻게 관리하는 것이 좋을까요?',
    options: [
      '전부 써버린다',
      '저금통에 모두 넣는다',
      '일부는 저축하고 일부는 사용한다',
      '부모님께 보관해달라고 한다'
    ],
    correctAnswer: 2
  }
];

export const api = {
  // Auth
  login: async (username: string, password: string) => {
    await delay(1000);
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      return { success: true, data: { id: user.id, username: user.username, userType: user.userType } };
    }
    return { success: false, error: '아이디 또는 비밀번호가 일치하지 않습니다.' };
  },
  
  register: async (username: string, password: string, userType: 'user' | 'guardian') => {
    await delay(1000);
    if (users.find(u => u.username === username)) {
      return { success: false, error: '이미 사용중인 아이디입니다.' };
    }
    const newUser = { id: String(users.length + 1), username, password, userType };
    users.push(newUser);
    return { success: true, data: { id: newUser.id, username: newUser.username, userType: newUser.userType } };
  },
  
  // Financial data
  getFinancialData: async () => {
    await delay(500);
    return { success: true, data: financialData };
  },
  
  addExpense: async (expense: { title: string; amount: number; date: string; category: string }) => {
    await delay(500);
    const newExpense = { ...expense, id: String(financialData.expenses.length + 1) };
    financialData.expenses.push(newExpense);
    financialData.balance -= expense.amount;
    return { success: true, data: newExpense };
  },
  
  addIncome: async (income: { title: string; amount: number; date: string; category: string }) => {
    await delay(500);
    const newIncome = { ...income, id: String(financialData.incomes.length + 1) };
    financialData.incomes.push(newIncome);
    financialData.balance += income.amount;
    return { success: true, data: newIncome };
  },
  
  // Quiz
  getQuizzes: async () => {
    await delay(500);
    return { success: true, data: quizzes };
  },
  
  submitQuizAnswer: async (quizId: string, answerIndex: number) => {
    await delay(500);
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) {
      return { success: false, error: '퀴즈를 찾을 수 없습니다.' };
    }
    const isCorrect = quiz.correctAnswer === answerIndex;
    return { 
      success: true, 
      data: { 
        isCorrect, 
        correctAnswer: quiz.correctAnswer 
      } 
    };
  }
};
