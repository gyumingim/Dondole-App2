
import React from 'react';
import { 
  View, 
  Text as RNText, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  TouchableOpacityProps, 
  TextInputProps, 
  Platform, 
  ScrollView 
} from 'react-native';
import styled from 'styled-components/native';
import { theme } from '../styles/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

// Container Components
export const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.md}px;
`;

export const ScrollContainer = styled(ScrollView).attrs({
  contentContainerStyle: {
    flexGrow: 1,
    padding: theme.spacing.md,
  },
})`
  background-color: ${theme.colors.background};
`;

export const Card = styled.View<{pressed?: boolean}>`
  background-color: ${theme.colors.background};
  border-radius: ${theme.borderRadius.default}px;
  padding: ${theme.spacing.md}px;
  margin-bottom: ${theme.spacing.md}px;
  border-width: 1px;
  border-color: ${theme.colors.border};
  shadow-opacity: 0.1;
  shadow-radius: 5px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  elevation: 2;
  opacity: ${props => props.pressed ? 0.7 : 1};
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const Center = styled.View`
  align-items: center;
  justify-content: center;
`;

export const Spacer = styled.View<{size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'}>`
  height: ${props => props.size ? theme.spacing[props.size] : theme.spacing.md}px;
`;

// Text Components
export const Title = styled.Text`
  font-size: ${theme.fontSizes.xxlarge}px;
  font-weight: bold;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm}px;
`;

export const Subtitle = styled.Text`
  font-size: ${theme.fontSizes.xlarge}px;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs}px;
`;

export const Text = styled.Text`
  font-size: ${theme.fontSizes.medium}px;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs}px;
`;

export const SmallText = styled.Text`
  font-size: ${theme.fontSizes.small}px;
  color: ${theme.colors.secondary};
`;

export const ErrorText = styled.Text`
  font-size: ${theme.fontSizes.small}px;
  color: ${theme.colors.danger};
  margin-bottom: ${theme.spacing.sm}px;
`;

// Input Components
export const Input = styled.TextInput`
  height: 48px;
  border-width: 1px;
  border-color: ${theme.colors.border};
  border-radius: ${theme.borderRadius.default}px;
  padding: 0 ${theme.spacing.md}px;
  font-size: ${theme.fontSizes.medium}px;
  margin-bottom: ${theme.spacing.md}px;
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
`;

export const PasswordInput = styled(Input).attrs({
  secureTextEntry: true
})``;

// Button Components
export const Button = styled.TouchableOpacity<{disabled?: boolean}>`
  background-color: ${props => props.disabled ? theme.colors.secondary : theme.colors.primary};
  border-radius: ${theme.borderRadius.default}px;
  padding: ${theme.spacing.md}px;
  align-items: center;
  justify-content: center;
  margin-bottom: ${theme.spacing.md}px;
`;

export const ButtonText = styled.Text`
  color: ${theme.colors.light};
  font-size: ${theme.fontSizes.medium}px;
  font-weight: bold;
`;

export const TextButton = styled.TouchableOpacity`
  padding: ${theme.spacing.xs}px;
`;

export const TextButtonText = styled.Text`
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.medium}px;
  text-decoration: underline;
`;

export const BackButton = styled.TouchableOpacity`
  padding: ${theme.spacing.sm}px;
  margin-right: ${theme.spacing.sm}px;
`;

// Form Components
export const Label = styled.Text`
  font-size: ${theme.fontSizes.medium}px;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs}px;
`;

export const SelectInput = styled.Picker`
  height: 48px;
  border-width: 1px;
  border-color: ${theme.colors.border};
  border-radius: ${theme.borderRadius.default}px;
  margin-bottom: ${theme.spacing.md}px;
  background-color: ${theme.colors.background};
`;
