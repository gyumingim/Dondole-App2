
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Card,
  Button,
  Text,
  SmallText,
  Center,
  Row,
  Spacer
} from '../components/StyledComponents';
import { ChevronRight } from 'lucide-react';

const Start = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Title>시작하기</Title>
      <Text>사용자의 프로필 중 시작할 역할을 선택하세요.</Text>
      
      <Spacer />
      
      <Card onClick={() => navigate('/register?type=user')} style={{ cursor: 'pointer' }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <div>
            <Text style={{ fontWeight: 'bold' }}>사용자로 가입하기</Text>
            <SmallText>사용자는 서비스를 직접적으로 사용하여 금융을 배워나가요.</SmallText>
          </div>
          <ChevronRight />
        </Row>
        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '24px', marginRight: '10px' }}>😊</span>
        </div>
      </Card>
      
      <Card onClick={() => navigate('/register?type=guardian')} style={{ cursor: 'pointer' }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <div>
            <Text style={{ fontWeight: 'bold' }}>보호자로 가입하기</Text>
            <SmallText>보호자는 사용자의 모든 내역을 확인하고, 관리해요.</SmallText>
          </div>
          <ChevronRight />
        </Row>
        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '24px', marginRight: '10px' }}>👨‍👩‍👧‍👦</span>
        </div>
      </Card>
      
      <Spacer />
      
      <Button onClick={() => navigate('/')}>
        돌아가기
      </Button>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>아직 계정이 없으신가요?</SmallText>
        <TextButton onClick={() => navigate('/')}>로그인하기</TextButton>
      </Center>
      
      <Spacer size="lg" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Start;
