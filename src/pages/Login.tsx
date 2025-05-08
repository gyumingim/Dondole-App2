
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { userAtom } from '../store/atoms';
import { api } from '../services/api';
import {
  Container,
  Title,
  Input,
  PasswordInput,
  Button,
  Text,
  SmallText,
  Center,
  Spacer,
  TextButton,
  ErrorText
} from '../components/StyledComponents';

const Login = () => {
  const navigate = useNavigate();
  const [, setUser] = useAtom(userAtom);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError('아이디와 비밀번호를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await api.login(username, password);
      if (response.success) {
        setUser({
          loggedIn: true,
          userId: response.data.id,
          username: response.data.username,
          userType: response.data.userType as 'user' | 'guardian'
        });
        
        // Show a success alert
        alert('로그인에 성공했습니다!');
        
        // Navigate based on user type
        if (response.data.userType === 'user') {
          navigate('/dashboard');
        } else {
          navigate('/guardian-dashboard');
        }
      } else {
        setError(response.error);
      }
    } catch (err) {
      setError('로그인 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <Spacer size="xl" />
      
      <Center>
        <Text>나를 위한 금융 관리</Text>
      </Center>
      
      <Center>
        <Title style={{ color: '#007BFF', fontSize: '3rem' }}>돈돌씨</Title>
      </Center>
      
      <Spacer size="xl" />
      
      <Text>아이디</Text>
      <Input
        placeholder="아이디를 입력해주세요."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      
      <Text>비밀번호</Text>
      <PasswordInput
        placeholder="비밀번호를 입력해주세요."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      
      {error && <ErrorText>{error}</ErrorText>}
      
      <Spacer />
      
      <Button onClick={handleLogin} disabled={isLoading}>
        {isLoading ? '로그인 중...' : '로그인 하기'}
      </Button>
      
      <Spacer />
      
      <Center>
        <SmallText>아직 계정이 없으신가요?</SmallText>
        <TextButton onClick={() => navigate('/start')}>회원가입하기</TextButton>
      </Center>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Login;
