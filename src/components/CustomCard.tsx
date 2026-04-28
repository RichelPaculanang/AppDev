import React, { useState } from 'react';
import { Alert, Text, View, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import CustomTextInput from './CustomTextInput';

interface CustomCard {
  label: string;
  placeholder?: string;
}

const CustomCard: React.FC<CustomCard> = ({ label, placeholder }) => {
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Submitted!', `You entered: ${inputValue}`);
    }, 2000);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <CustomTextInput
        label={label}
        placeholder={placeholder}
        placeholderStyle={styles.inputPlaceholder}
        value={inputValue}
        onChangeText={setInputValue}
        containerStyle={styles.inputContainer}
        textStyle={styles.inputText}
      />
      {inputValue ? (
        <Text style={styles.preview}>Preview: {inputValue}</Text>
      ) : null}
    </View>
  );
};

interface Styles {
  card: ViewStyle;
  label: TextStyle;
  inputLabel: TextStyle;
  inputText: TextStyle;
  inputPlaceholder?: TextStyle;
  inputContainer?: ViewStyle;
  preview?: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  card: {
    width: '80%',
    padding: 20,
    backgroundColor: '#d52c73',
    borderRadius: 12,
  },
  label: {
    fontSize: 16,
    color: 'white',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  inputLabel: {
    fontSize: 14,
    color: 'white',
    marginBottom: 4,
  },
  inputText: {
    fontSize: 14,
    color: 'black',
  },
  inputPlaceholder: {
    color: '#aaa',
  },
  inputContainer: {
    marginBottom: 8,
  },
  preview: {
    marginTop: 8,
    color: 'white',
    fontStyle: 'italic',
  },
});

export default CustomCard;