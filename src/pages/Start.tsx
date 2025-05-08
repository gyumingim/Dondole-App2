
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { userAtom } from '../store/atoms';
import {
  Container,
  Title,
  Subtitle,
  Button,
  Text,
  Spacer,
  Card,
  SmallText,
  Center,
  Row
} from '../components/StyledComponents';

// Create a TextButton component since it's missing
const TextButton = ({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) => (
  <button
    onClick={onClick}
    style={{
      background: 'none',
      border: 'none',
      color: '#007BFF',
      fontSize: '1rem',
      cursor: 'pointer',
      padding: 0,
    }}
  >
    {children}
  </button>
);

const Start = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState<'user' | 'guardian' | null>(null);
  const [, setUser] = useAtom(userAtom);

  const handleContinue = () => {
    if (!userType) {
      alert('사용자 유형을 선택해주세요.');
      return;
    }
    
    // Set user type in global state
    setUser(prev => ({
      ...prev,
      userType
    }));
    
    navigate('/register');
  };
  
  return (
    <Container>
      <Spacer size="lg" />
      
      <Title>사용자 유형 선택</Title>
      <Text>돈돌씨를 어떻게 사용하실 건가요?</Text>
      
      <Spacer size="lg" />
      
      <Card 
        onClick={() => setUserType('user')}
        style={{
          cursor: 'pointer',
          border: userType === 'user' ? '2px solid #007BFF' : '1px solid #DEE2E6',
          padding: '20px',
        }}
      >
        <Row>
          <div style={{ marginRight: '15px' }}>
            <img 
              src="/lovable-uploads/c892ac24-aaf1-45cb-b703-39ce37c6bcf6.png"
              alt="User" 
              style={{ width: '40px', height: '40px' }} 
            />
          </div>
          <div>
            <Subtitle>초등학생 이용자</Subtitle>
            <SmallText>돈돌씨로 용돈 관리를 해볼래요!</SmallText>
          </div>
        </Row>
      </Card>
      
      <Spacer />
      
      <Card 
        onClick={() => setUserType('guardian')}
        style={{
          cursor: 'pointer',
          border: userType === 'guardian' ? '2px solid #007BFF' : '1px solid #DEE2E6',
          padding: '20px',
        }}
      >
        <Row>
          <div style={{ marginRight: '15px' }}>
            <img 
              src="/lovable-uploads/c892ac24-aaf1-45cb-b703-39ce37c6bcf6.png"
              alt="Guardian" 
              style={{ width: '40px', height: '40px' }} 
            />
          </div>
          <div>
            <Subtitle>부모님</Subtitle>
            <SmallText>아이의 돈돌씨 이용을 도와줄게요!</SmallText>
          </div>
        </Row>
      </Card>
      
      <Spacer size="lg" />
      
      <Button onClick={handleContinue}>
        다음
      </Button>
      
      <Center style={{ marginTop: '15px' }}>
        <TextButton onClick={() => navigate('/')}>이미 계정이 있어요</TextButton>
      </Center>
      
      <Spacer size="xl" />
      
      <Center>
        <TextButton onClick={() => navigate('/dashboard')}>
          데모 계정으로 둘러보기
        </TextButton>
      </Center>
    </Container>
  );
};

export default Start;
