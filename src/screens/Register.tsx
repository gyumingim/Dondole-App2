
import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAtom } from 'jotai';
import { userAtom } from '../store/atoms';
import { api } from '../services/api';
import { 
  Container, 
  Title, 
  Input, 
  PasswordInput, 
  Button, 
  ButtonText,
  Text, 
  ErrorText,
  Spacer,
  Center,
  SmallText,
  BackButton,
  Row
} from '../components/StyledComponents';
import { Picker } from '@react-native-picker/picker';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

type RootStackParamList = {
  Register: { type?: 'user' | 'guardian' };
  Start: undefined;
  Dashboard: undefined;
  'Guardian-Dashboard': undefined;
};

type RegisterScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Register'>;
type RegisterScreenRouteProp = RouteProp<RootStackParamList, 'Register'>;

const Register = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const route = useRoute<RegisterScreenRouteProp>();
  const [, setUser] = useAtom(userAtom);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState<'user' | 'guardian'>('user');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  useEffect(() => {
    // Get user type from params if available
    if (route.params?.type) {
      setUserType(route.params.type);
    }
  }, [route.params]);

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
        Alert.alert('성공', '회원가입에 성공했습니다!');
        
        // Navigate based on user type
        if (response.data.userType === 'user') {
          navigation.navigate('Dashboard');
        } else {
          navigation.navigate('Guardian-Dashboard');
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
        <BackButton onPress={() => navigation.navigate('Start')}>
          <ChevronLeft size={24} color="#000" />
        </BackButton>
        <Title>회원가입</Title>
      </Row>
      <Text>아래 내용을 다체 입력해주세요.</Text>
      
      <Spacer />
      
      <Text>사용 아이디</Text>
      <Input
        placeholder="사용할 아이디를 입력해주세요."
        value={username}
        onChangeText={setUsername}
      />
      {error.includes('아이디') && <ErrorText>* 이미 사용중인 아이디 입니다.</ErrorText>}
      
      <Text>비밀번호</Text>
      <Input
        secureTextEntry={!showPassword}
        placeholder="사용할 비밀번호를 입력해주세요."
        value={password}
        onChangeText={setPassword}
        right={
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={20} color="#000" /> : <Eye size={20} color="#000" />}
          </TouchableOpacity>
        }
      />
      
      <Text>비밀번호 확인</Text>
      <Input
        secureTextEntry={!showPassword}
        placeholder="입력한 비밀번호를 다시 입력해주세요."
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        right={
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={20} color="#000" /> : <Eye size={20} color="#000" />}
          </TouchableOpacity>
        }
      />
      
      <Text>등급 책정</Text>
      <View style={{ 
        borderWidth: 1, 
        borderColor: theme.colors.border, 
        borderRadius: theme.borderRadius.default, 
        marginBottom: theme.spacing.md 
      }}>
        <Picker
          selectedValue={userType}
          onValueChange={(value) => setUserType(value as 'user' | 'guardian')}
        >
          <Picker.Item label="일반 사용자" value="user" />
          <Picker.Item label="보호자" value="guardian" />
        </Picker>
      </View>
      
      {error && !error.includes('아이디') && <ErrorText>{error}</ErrorText>}
      
      <Spacer />
      
      <Button onPress={handleRegister} disabled={isLoading}>
        <ButtonText>{isLoading ? '가입 중...' : '가입하기'}</ButtonText>
      </Button>
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Register;
