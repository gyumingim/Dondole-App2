
import React, { useEffect, useState } from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAtom } from 'jotai';
import { userAtom, balanceAtom, expensesAtom, incomesAtom } from '../store/atoms';
import { api } from '../services/api';
import { formatCurrency } from '../utils/helpers';
import {
  Container,
  Card,
  Title,
  Text,
  SmallText,
  Row,
  Spacer,
  Center
} from '../components/StyledComponents';

type RootStackParamList = {
  Dashboard: undefined;
  Login: undefined;
  Expense: undefined;
  'Expense-Add': undefined;
  Quiz: undefined;
};

type DashboardScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

const Dashboard = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const [user] = useAtom(userAtom);
  const [balance, setBalance] = useAtom(balanceAtom);
  const [expenses, setExpenses] = useAtom(expensesAtom);
  const [incomes, setIncomes] = useAtom(incomesAtom);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    if (!user.loggedIn) {
      navigation.navigate('Login');
      return;
    }

    // Fetch financial data
    const fetchData = async () => {
      try {
        const response = await api.getFinancialData();
        if (response.success) {
          setBalance(response.data.balance);
          setExpenses(response.data.expenses);
          setIncomes(response.data.incomes);
        }
      } catch (err) {
        console.error('Error fetching financial data:', err);
        Alert.alert('오류', '데이터를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigation, user, setBalance, setExpenses, setIncomes]);

  return (
    <Container>
      <Spacer />
      
      <Card>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View>
            <Text>오윤찬님의 잔여금액</Text>
            <Title>{formatCurrency(balance)}</Title>
          </View>
          <Image
            source={require('../../public/lovable-uploads/c892ac24-aaf1-45cb-b703-39ce37c6bcf6.png')}
            style={{ width: 50, height: 50 }}
          />
        </Row>
      </Card>
      
      <Spacer />
      
      <Card onPress={() => navigation.navigate('Expense')}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Row>
              <Image
                source={require('../../public/lovable-uploads/5821c807-5a8a-412d-8f77-74af6e805540.png')}
                style={{ width: 30, height: 30, marginRight: 10 }}
              />
              <Text>고정 지출</Text>
            </Row>
            <SmallText>고정 지출을 설정하고 관리해요.</SmallText>
          </View>
        </Row>
      </Card>
      
      <Card onPress={() => navigation.navigate('Expense-Add')}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Row>
              <Image
                source={require('../../public/lovable-uploads/23479b39-42be-4e9f-a047-258649e4c262.png')}
                style={{ width: 30, height: 30, marginRight: 10 }}
              />
              <Text>오늘의 소비</Text>
            </Row>
            <SmallText>오늘의 나의 지출을 확인해요.</SmallText>
          </View>
        </Row>
      </Card>
      
      <Card onPress={() => navigation.navigate('Quiz')}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Row>
              <Image
                source={require('../../public/lovable-uploads/80f3ce75-1609-48e0-88a2-c20dcb789676.png')}
                style={{ width: 30, height: 30, marginRight: 10 }}
              />
              <Text>금융 퀴즈</Text>
            </Row>
            <SmallText>퀴즈를 풀고, 금융 지식을 쌓아요.</SmallText>
          </View>
        </Row>
      </Card>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Dashboard;
