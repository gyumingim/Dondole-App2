
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAtom } from 'jotai';
import { expensesAtom, balanceAtom } from '../store/atoms';
import { api } from '../services/api';
import { ChevronLeft, Calendar as CalendarIcon, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { 
  Container, 
  Title, 
  Input, 
  Button, 
  Text, 
  Spacer, 
  Row, 
  BackButton, 
  Center, 
  SmallText,
  Card
} from '../components/StyledComponents';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const Expense = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isExpense = location.pathname.includes('expenses');
  const [, setExpenses] = useAtom(expensesAtom);
  const [, setBalance] = useAtom(balanceAtom);
  
  const [date, setDate] = useState<Date>(new Date());
  const [selectedExpense, setSelectedExpense] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  
  const expenseList = [
    { id: '1', title: '병원', amount: 4000, category: 'health' },
    { id: '2', title: '저금', amount: 12000, category: 'savings' },
    { id: '3', title: '용산하야 강아 서면에서 놀기', amount: 14000, category: 'entertainment' },
    { id: '4', title: '재학대회 버티 추가 금액', amount: 10000, category: 'education' }
  ];
  
  const handleAddExpense = () => {
    setShowForm(true);
    setSelectedExpense(null);
  };
  
  const handleSelectExpense = (id: string) => {
    setSelectedExpense(id);
    setShowForm(true);
  };
  
  const handleSubmit = async () => {
    if (!title) {
      alert('지출 내용을 입력해주세요.');
      return;
    }
    
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }
    
    setLoading(true);
    
    try {
      const expenseData = {
        title,
        amount: Number(amount),
        date: format(date, 'yyyy-MM-dd'),
        category: '기타'
      };
      
      const response = await api.addExpense(expenseData);
      
      if (response.success) {
        setExpenses(prev => [...prev, response.data]);
        setBalance(prev => prev - expenseData.amount);
        
        alert('지출이 등록되었습니다!');
        setShowForm(false);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('지출 등록에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  // Render expense list view
  if (!showForm) {
    return (
      <Container>
        <Row>
          <BackButton onClick={() => navigate('/dashboard')}>
            <ChevronLeft />
          </BackButton>
          <Title style={{ fontSize: '1.2rem', marginLeft: '5px' }}>
            {isExpense ? '고정 지출' : '오늘의 소비'}
          </Title>
          <ChevronDown style={{ marginLeft: '5px' }} />
        </Row>
        <Text>고정 지출을 등록/관리하세요.</Text>
        
        <Row style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '10px' }}>
          <Text>2023년 11월</Text>
          <div>
            <ChevronLeft style={{ marginRight: '15px', cursor: 'pointer' }} />
            <ChevronRight style={{ cursor: 'pointer' }} />
          </div>
        </Row>
        
        <div className="calendar-container" style={{ marginBottom: '20px' }}>
          <Calendar
            mode="single"
            selected={date}
            onSelect={(newDate) => newDate && setDate(newDate)}
            className="rounded-md border"
          />
        </div>
        
        <Text style={{ fontWeight: 'bold', marginBottom: '15px' }}>
          오늘의 고정 지출 총 12000원
        </Text>
        
        {expenseList.map((expense) => (
          <Card 
            key={expense.id}
            onClick={() => handleSelectExpense(expense.id)}
            style={{ 
              cursor: 'pointer', 
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              padding: '12px'
            }}
          >
            <div 
              style={{ 
                width: '30px', 
                height: '30px', 
                borderRadius: '5px', 
                backgroundColor: expense.category === 'savings' ? '#007BFF' : '#f1f1f1',
                marginRight: '15px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: expense.category === 'savings' ? 'white' : '#666'
              }}
            >
              ￦
            </div>
            <div style={{ flex: 1 }}>
              <Text>{expense.title}</Text>
              <SmallText style={{ color: '#999' }}>￦ {expense.amount.toLocaleString()}</SmallText>
            </div>
          </Card>
        ))}
        
        <div style={{ 
          position: 'fixed', 
          bottom: '30px', 
          right: '30px', 
          width: '40px', 
          height: '40px', 
          borderRadius: '50%', 
          backgroundColor: '#007BFF', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          cursor: 'pointer',
          color: 'white'
        }} onClick={handleAddExpense}>
          +
        </div>
        
        <Spacer size="xl" />
        
        <Center>
          <SmallText>Developed by Oh yun chan</SmallText>
        </Center>
      </Container>
    );
  }
  
  // Render expense form view
  return (
    <Container>
      <Row>
        <BackButton onClick={() => setShowForm(false)}>
          <ChevronLeft />
        </BackButton>
        <Title style={{ fontSize: '1.2rem', marginLeft: '5px' }}>
          {isExpense ? '고정 지출 등록' : '오늘의 소비 등록'}
        </Title>
      </Row>
      
      <Spacer />
      
      <Text>지출 내용</Text>
      <Input
        placeholder="지출 내용을 입력하세요. ex) 햄버거"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <Text>예상 금액</Text>
      <Input
        placeholder="예상 금액을 입력주세요. ex) 10000"
        value={amount}
        onChange={(e) => {
          // Only allow numbers
          const value = e.target.value.replace(/[^0-9]/g, '');
          setAmount(value);
        }}
        type="number"
      />
      
      <Spacer />
      
      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? '등록 중...' : '지출 등록하기'}
      </Button>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

// Helper component for ChevronDown icon
const ChevronDown = ({ style }: { style?: React.CSSProperties }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default Expense;
