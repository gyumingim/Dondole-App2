
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAtom } from 'jotai';
import { expensesAtom, balanceAtom } from '../store/atoms';
import { api } from '../services/api';
import { getTodayDate } from '../utils/helpers';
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
  SmallText
} from '../components/StyledComponents';
import { ChevronLeft } from 'lucide-react';

const Expense = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isExpense = location.pathname.includes('expenses');
  const [, setExpenses] = useAtom(expensesAtom);
  const [, setBalance] = useAtom(balanceAtom);
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  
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
        date: getTodayDate(),
        category: category || '기타'
      };
      
      const response = await api.addExpense(expenseData);
      
      if (response.success) {
        // Update local state
        setExpenses(prev => [...prev, response.data]);
        setBalance(prev => prev - expenseData.amount);
        
        // Show success alert
        alert('지출이 등록되었습니다!');
        
        // Navigate back
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('지출 등록에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Container>
      <Row>
        <BackButton onClick={() => navigate('/dashboard')}>
          <ChevronLeft />
        </BackButton>
        <Title>
          {isExpense ? '오늘의 소비 등록' : '수입 등록'}
        </Title>
      </Row>
      <Text>지출 내역을 등록/관리하세요.</Text>
      
      <Spacer />
      
      <Text>지출 내용</Text>
      <Input
        placeholder="지출 내용을 입력하세요. ex) 햄버거"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <Text>예상 금액</Text>
      <Input
        placeholder="예상 예상 금액을 입력주세요. ex) 10000"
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

export default Expense;
