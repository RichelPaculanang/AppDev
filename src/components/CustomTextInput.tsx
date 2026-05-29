import { Dimensions, Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';

interface CustomTextInput {
  placeholder: string;
  label: string;
  labelStyle: any;
  value: string;
  onChangeText: (text: string) => void;
  containerStyle?: any;
  textStyle?: any;
}
const CustomTextInput: React.FC<CustomTextInput> = ({
  placeholder,
  label,
  labelStyle,
  value,
  onChangeText,
  containerStyle,
  textStyle,
}) => {
  const { width } = Dimensions.get('window');

  return (
    <View style={containerStyle}>
      <Text style={labelStyle}>{label}</Text>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={'#c58fbd'}
        value={value}
        onChangeText={onChangeText}
        style={[
          textStyle,
          {
            width: 240,
            borderBottomWidth: 1,
          },
        ]}
      />
    </View>
  );
};

export default CustomTextInput;