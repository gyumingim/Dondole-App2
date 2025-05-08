
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  ErrorText,
  Spacer,
  SelectInput,
  Center,
  SmallText,
  BackButton,
  Row
} from '../components/StyledComponents';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setUser] = useAtom(userAtom);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState<'user' | 'guardian'>('user');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  useEffect(() => {
    // Get user type from query params if available
    const params = new URLSearchParams(location.search);
    const type = params.get('type') as 'user' | 'guardian';
    if (type === 'user' || type === 'guardian') {
      setUserType(type);
    }
  }, [location]);

  const handleRegister = async () => {
    if (!username) {
      setError('아이디를 입력해주세요.');
      return;
    }
    
    if (!password) {
      setError('비밀번호를 입력해주세요.');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    try {
      const response = await api.register(username, password, userType);
      if (response.success) {
        setUser({
          loggedIn: true,
          userId: response.data.id,
          username: response.data.username,
          userType: response.data.userType
        });
        
        // Show a success alert
        alert('회원가입에 성공했습니다!');
        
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
      setError('회원가입 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <Row>
        <BackButton onClick={() => navigate('/start')}>
          <ChevronLeft />
        </BackButton>
        <Title>회원가입</Title>
      </Row>
      <Text>아래 내용을 다체 입력해주세요.</Text>
      
      <Spacer />
      
      <Text>사용 아이디</Text>
      <Input
        placeholder="사용할 아이디를 입력해주세요."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      {error.includes('아이디') && <ErrorText>* 이미 사용중인 아이디 입니다.</ErrorText>}
      
      <Text>비밀번호</Text>
      <div style={{ position: 'relative' }}>
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="사용할 비밀번호를 입력해주세요."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div 
          style={{ 
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            cursor: 'pointer'
          }}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </div>
      </div>
      
      <Text>비밀번호 확인</Text>
      <div style={{ position: 'relative' }}>
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="입력한 비밀번호를 다시 입력해주세요."
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <div 
          style={{ 
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            cursor: 'pointer'
          }}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </div>
      </div>
      
      <Text>등급 책정</Text>
      <SelectInput
        value={userType}
        onChange={(e) => setUserType(e.target.value as 'user' | 'guardian')}
      >
        <option value="user">일반 사용자</option>
        <option value="guardian">보호자</option>
      </SelectInput>
      
      {error && !error.includes('아이디') && <ErrorText>{error}</ErrorText>}
      
      <Spacer />
      
      <Button onClick={handleRegister} disabled={isLoading}>
        {isLoading ? '가입 중...' : '가입하기'}
      </Button>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Register;
