
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Text,
  Card,
  Button,
  Row,
  Spacer,
  SmallText,
  BackButton,
  Center
} from '../components/StyledComponents';
import { api } from '../services/api';
import { ChevronLeft, Check } from 'lucide-react';

interface QuizOption {
  text: string;
  selected: boolean;
  correct?: boolean;
}

interface Quiz {
  id: string;
  question: string;
  options: QuizOption[];
}

const Quiz = () => {
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await api.getQuizzes();
        if (response.success) {
          // Get the first quiz and transform its options
          const firstQuiz = response.data[0];
          setQuiz({
            id: firstQuiz.id,
            question: firstQuiz.question,
            options: firstQuiz.options.map((option: string) => ({
              text: option,
              selected: false
            }))
          });
        }
      } catch (error) {
        console.error('Error fetching quiz:', error);
        alert('퀴즈를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, []);

  const handleOptionSelect = (index: number) => {
    if (submitted) return; // Prevent selection after submission
    
    if (!quiz) return;
    
    setQuiz({
      ...quiz,
      options: quiz.options.map((option, i) => ({
        ...option,
        selected: i === index
      }))
    });
  };

  const handleSubmit = async () => {
    if (!quiz) return;
    
    const selectedIndex = quiz.options.findIndex(option => option.selected);
    if (selectedIndex === -1) {
      alert('답변을 선택해주세요.');
      return;
    }
    
    try {
      const response = await api.submitQuizAnswer(quiz.id, selectedIndex);
      if (response.success) {
        setIsCorrect(response.data.isCorrect);
        
        // Update quiz options with correct answer
        setQuiz({
          ...quiz,
          options: quiz.options.map((option, i) => ({
            ...option,
            correct: i === response.data.correctAnswer
          }))
        });
        
        setSubmitted(true);
        
        // Show result alert
        if (response.data.isCorrect) {
          alert('정답입니다! 잘 하셨어요!');
        } else {
          alert('아쉽네요! 다시 한번 생각해보세요.');
        }
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      alert('답변 제출에 실패했습니다.');
    }
  };

  const handleNextQuiz = () => {
    // In a real app, this would fetch the next quiz
    // For now, we'll just go back to the dashboard
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <Container>
        <Center>
          <Text>퀴즈를 불러오는 중...</Text>
        </Center>
      </Container>
    );
  }

  return (
    <Container>
      <Row>
        <BackButton onClick={() => navigate('/dashboard')}>
          <ChevronLeft />
        </BackButton>
        <Title>4월 30일 금융 퀴즈</Title>
      </Row>
      <Text>오윤찬님 오늘의 금융 문제를 풀어보세요.</Text>
      
      <Spacer />
      
      {quiz && (
        <>
          <Card>
            <Row style={{ alignItems: 'flex-start' }}>
              <div style={{ marginRight: '8px', color: '#007BFF' }}>Q.</div>
              <Text>{quiz.question}</Text>
            </Row>
          </Card>
          
          <Spacer />
          
          {quiz.options.map((option, index) => (
            <Card 
              key={index} 
              onClick={() => handleOptionSelect(index)}
              style={{
                cursor: submitted ? 'default' : 'pointer',
                backgroundColor: option.selected ? '#f0f7ff' : '#fff',
                borderColor: option.correct ? '#28A745' : (option.selected ? '#007BFF' : '#DEE2E6')
              }}
            >
              <Row style={{ justifyContent: 'space-between' }}>
                <Text>{option.text}</Text>
                {option.selected && !submitted && (
                  <div style={{ color: '#007BFF' }}>
                    <Check size={20} />
                  </div>
                )}
                {submitted && option.correct && (
                  <div style={{ color: '#28A745' }}>
                    <Check size={20} />
                  </div>
                )}
              </Row>
            </Card>
          ))}
          
          <Spacer />
          
          <Button 
            onClick={submitted ? handleNextQuiz : handleSubmit}
          >
            {submitted ? '다음으로' : '선택 완료'}
          </Button>
        </>
      )}
      
      <Spacer size="xl" />
      
      <Center>
        <SmallText>Developed by Oh yun chan</SmallText>
      </Center>
    </Container>
  );
};

export default Quiz;
