
import React, { useState } from 'react';
import { Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAtom } from 'jotai';
import { userAtom } from '../store/atoms';
import {
  Container,
  Title,
  Subtitle,
  Button,
  ButtonText,
  Text,
  Spacer,
  Card,
  SmallText,
  Center,
  Row,
  TextButton,
  TextButtonText
} from '../components/StyledComponents';

type RootStackParamList = {
  Start: undefined;
  Register: undefined;
  Dashboard: undefined;
  Login: undefined;
};

type StartScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Start'>;

const Start = () => {
  const navigation = useNavigation<StartScreenNavigationProp>();
  const [userType, setUserType] = useState<'user' | 'guardian' | null>(null);
  const [, setUser] = useAtom(userAtom);

  const handleContinue = () => {
    if (!userType) {
      Alert.alert('알림', '사용자 유형을 선택해주세요.');
      return;
    }
    
    // Set user type in global state
    setUser(prev => ({
      ...prev,
      userType
    }));
    
    navigation.navigate('Register');
  };
  
  return (
    <Container>
      <Spacer size="lg" />
      
      <Title>사용자 유형 선택</Title>
      <Text>돈돌씨를 어떻게 사용하실 건가요?</Text>
      
      <Spacer size="lg" />
      
      <Card 
        pressed={userType === 'user'}
        onPress={() => setUserType('user')}
      >
        <Row>
          <Image 
            source={require('../../public/lovable-uploads/c892ac24-aaf1-45cb-b703-39ce37c6bcf6.png')}
            style={{ width: 40, height: 40, marginRight: 15 }} 
          />
          <div>
            <Subtitle>초등학생 이용자</Subtitle>
            <SmallText>돈돌씨로 용돈 관리를 해볼래요!</SmallText>
          </div>
        </Row>
      </Card>
      
      <Spacer />
      
      <Card
        pressed={userType === 'guardian'}
        onPress={() => setUserType('guardian')}
      >
        <Row>
          <Image
            source={require('../../public/lovable-uploads/c892ac24-aaf1-45cb-b703-39ce37c6bcf6.png')}
            style={{ width: 40, height: 40, marginRight: 15 }}
          />
          <div>
            <Subtitle>부모님</Subtitle>
            <SmallText>아이의 돈돌씨 이용을 도와줄게요!</SmallText>
          </div>
        </Row>
      </Card>
      
      <Spacer size="lg" />
      
      <Button onPress={handleContinue}>
        <ButtonText>다음</ButtonText>
      </Button>
      
      <Center style={{ marginTop: 15 }}>
        <TextButton onPress={() => navigation.navigate('Login')}>
          <TextButtonText>이미 계정이 있어요</TextButtonText>
        </TextButton>
      </Center>
      
      <Spacer size="xl" />
      
      <Center>
        <TextButton onPress={() => navigation.navigate('Dashboard')}>
          <TextButtonText>데모 계정으로 둘러보기</TextButtonText>
        </TextButton>
      </Center>
    </Container>
  );
};

export default Start;
