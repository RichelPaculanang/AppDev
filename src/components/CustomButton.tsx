import {
  ActivityIndicator,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface CustomButtonProps {
  containerStyle?: ViewStyle;
  label: string;
  textStyle?: TextStyle;
  onPress: () => void;
  loading?: boolean;
}

const CustomButton = ({
  containerStyle,
  label,
  textStyle,
  onPress,
  loading,
}: CustomButtonProps) => {
  const { width, height } = Dimensions.get('window');

  return (
    <>
      {loading ? (
        <View style={{ height: 80, padding: 16 }}>
          <ActivityIndicator size={'large'} color={'blue'} />
        </View>
      ) : (
        <TouchableOpacity onPress={onPress} style={containerStyle} activeOpacity={0.8}>
          <View style={{ padding: width * 0.014, alignItems: 'center' }}>
            <Text style={textStyle}>{label}</Text>
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default CustomButton;