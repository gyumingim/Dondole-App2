
import styled from 'styled-components';
import { theme } from '../styles/theme';

// Containers
export const Container = styled.div`
  flex: 1;
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.background};
`;

export const SafeAreaView = styled.div`
  flex: 1;
  background-color: ${theme.colors.background};
`;

export const ScrollView = styled.div`
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
`;

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Card = styled.div`
  background-color: ${theme.colors.background};
  border-radius: ${theme.borderRadius.default};
  padding: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
  box-shadow: ${theme.shadows.small};
`;

export const Center = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

// Typography
export const Title = styled.h1`
  font-size: ${theme.fontSizes.xxlarge};
  font-weight: bold;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

export const Subtitle = styled.h2`
  font-size: ${theme.fontSizes.xlarge};
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

export const Text = styled.p`
  font-size: ${theme.fontSizes.medium};
  color: ${theme.colors.text};
  margin: 0;
`;

export const SmallText = styled.p`
  font-size: ${theme.fontSizes.small};
  color: ${theme.colors.secondary};
  margin: 0;
`;

// Form elements
export const Input = styled.input`
  height: 48px;
  width: 100%;
  padding: 0 ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.default};
  font-size: ${theme.fontSizes.medium};
  margin-bottom: ${theme.spacing.md};
  background-color: ${theme.colors.light};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

export const PasswordInput = styled(Input).attrs({ type: 'password' })``;

export const Button = styled.button`
  height: 48px;
  width: 100%;
  background-color: ${theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.default};
  font-size: ${theme.fontSizes.medium};
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #0069d9;
  }
  
  &:disabled {
    background-color: ${theme.colors.secondary};
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled(Button)`
  background-color: ${theme.colors.secondary};
  
  &:hover {
    background-color: #5a6268;
  }
`;

export const TextButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.medium};
  cursor: pointer;
  padding: 0;
  
  &:hover {
    text-decoration: underline;
  }
`;

export const FormGroup = styled.div`
  margin-bottom: ${theme.spacing.md};
`;

export const Label = styled.label`
  display: block;
  font-size: ${theme.fontSizes.medium};
  margin-bottom: ${theme.spacing.xs};
  color: ${theme.colors.text};
`;

export const ErrorText = styled.p`
  color: ${theme.colors.danger};
  font-size: ${theme.fontSizes.small};
  margin-top: ${theme.spacing.xs};
`;

// Layout
export const Spacer = styled.div<{ size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' }>`
  height: ${props => theme.spacing[props.size || 'md']};
  width: ${props => theme.spacing[props.size || 'md']};
`;

export const Divider = styled.hr`
  border: 0;
  height: 1px;
  background-color: ${theme.colors.border};
  margin: ${theme.spacing.md} 0;
`;

export const PageHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
`;

export const Icon = styled.span`
  font-size: 24px;
`;

export const BackButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: ${theme.spacing.xs};
`;

export const SelectInput = styled.select`
  height: 48px;
  width: 100%;
  padding: 0 ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.default};
  font-size: ${theme.fontSizes.medium};
  margin-bottom: ${theme.spacing.md};
  background-color: ${theme.colors.light};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;
