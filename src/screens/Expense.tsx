
import React, { useState } from 'react';
import { View, Alert, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAtom } from 'jotai';
import { expensesAtom, balanceAtom } from '../store/atoms';
import { api } from '../services/api';
import { Calendar } from 'react-native-calendars';
import {
  Container,
  Title,
  Input,
  Button,
  ButtonText,
  Text,
  Spacer,
  Row,
  BackButton,
  Center,
  SmallText,
  Card
} from '../components/StyledComponents';
import { ChevronLeft, ChevronDown, ChevronRight, Plus } from 'lucide-react';

type RootStackParamList = {
  Expense: undefined;
  Dashboard: undefined;
};

type ExpenseScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Expense'>;

const Expense = () => {
  const navigation = useNavigation<ExpenseScreenNavigationProp>();
  const [, setExpenses] = useAtom(expensesAtom);
  const [, setBalance] = useAtom(balanceAtom);
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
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
      Alert.alert('알림', '지출 내용을 입력해주세요.');
      return;
    }
    
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert('알림', '올바른 금액을 입력해주세요.');
      return;
    }
    
    setLoading(true);
    
    try {
      const expenseData = {
        title,
        amount: Number(amount),
        date,
        category: '기타'
      };
      
      const response = await api.addExpense(expenseData);
      
      if (response.success) {
        setExpenses(prev => [...prev, response.data]);
        setBalance(prev => prev - expenseData.amount);
        
        Alert.alert('성공', '지출이 등록되었습니다!');
        setShowForm(false);
        navigation.navigate('Dashboard');
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      Alert.alert('오류', '지출 등록에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };
  
  // Render expense list view
  if (!showForm) {
    return (
      <Container>
        <Row>
          <BackButton onPress={() => navigation.navigate('Dashboard')}>
            <ChevronLeft size={24} color="#000" />
          </BackButton>
          <Title style={{ fontSize: 20, marginLeft: 5 }}>고정 지출</Title>
          <ChevronDown size={20} color="#000" style={{ marginLeft: 5 }} />
        </Row>
        <Text>고정 지출을 등록/관리하세요.</Text>
        
        <Row style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 }}>
          <Text>2023년 11월</Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity style={{ marginRight: 15 }}>
              <ChevronLeft size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity>
              <ChevronRight size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </Row>
        
        <View style={{ marginBottom: 20 }}>
          <Calendar
            current={date}
            onDayPress={(day) => setDate(day.dateString)}
            markedDates={{
              [date]: { selected: true, selectedColor: '#007BFF' }
            }}
            theme={{
              selectedDayBackgroundColor: '#007BFF',
              todayTextColor: '#007BFF',
              arrowColor: '#007BFF',
            }}
          />
        </View>
        
        <Text style={{ fontWeight: 'bold', marginBottom: 15 }}>
          오늘의 고정 지출 총 12000원
        </Text>
        
        {expenseList.map((expense) => (
          <TouchableOpacity 
            key={expense.id}
            onPress={() => handleSelectExpense(expense.id)}
          >
            <Card style={{ marginBottom: 10 }}>
              <Row>
                <View 
                  style={{ 
                    width: 30, 
                    height: 30, 
                    borderRadius: 5, 
                    backgroundColor: expense.category === 'savings' ? '#007BFF' : '#f1f1f1',
                    marginRight: 15,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Text style={{ color: expense.category === 'savings' ? 'white' : '#666' }}>￦</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text>{expense.title}</Text>
                  <SmallText style={{ color: '#999' }}>￦ {expense.amount.toLocaleString()}</SmallText>
                </View>
              </Row>
            </Card>
          </TouchableOpacity>
        ))}
        
        <TouchableOpacity 
          style={{ 
            position: 'absolute', 
            bottom: 30, 
            right: 30, 
            width: 50, 
            height: 50, 
            borderRadius: 25, 
            backgroundColor: '#007BFF', 
            justifyContent: 'center', 
            alignItems: 'center',
          }} 
          onPress={handleAddExpense}
        >
          <Plus size={24} color="#fff" />
        </TouchableOpacity>
        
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
        <BackButton onPress={() => setShowForm(false)}>
          <ChevronLeft size={24} color="#000" />
        </BackButton>
        <Title style={{ fontSize: 20, marginLeft: 5 }}>고정 지출 등록</Title>
      </Row>
      
      <Spacer />
      
      <Text>지출 내용</Text>
      <Input
        placeholder="지출 내용을 입력하세요. ex) 햄버거"
        value={title}
        onChangeText={setTitle}
      />
      
      <Text>예상 금액</Text>
      <Input
        placeholder="예상 금액을 입력주세요. ex) 10000"
        value={amount}
        onChangeText={(value) => {
          // Only allow numbers
          const numericValue = value.replace(/[^0-9]/g, '');
          setAmount(numericValue);
        }}
        keyboardType="numeric"
      />
      
      <Spacer />
      
      <Button onPress={handleSubmit} disabled={loading}>
        <ButtonText>{loading ? '등록 중...' : '지출 등록하기'}</ButtonText>
      </Button>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Expense;
