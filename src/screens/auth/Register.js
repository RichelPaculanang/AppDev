import { useState } from 'react';
import { Alert, Platform, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';

const cardStyle = {
  backgroundColor: '#e6dae0',
  borderRadius: 8,
  padding: 28,
  width: '85%',
  maxWidth: 300,
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.12,
      shadowRadius: 5,
    },
    android: {
      elevation: 8,
    },
  }),
};
const Register = () => {
  const [createEmail, setCreateEmail] = useState('');
  const [createPassword, setCreatePassword] = useState(''); 
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' }}>
      <View style={cardStyle}>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomTextInput
            label={'Email Address'}
            placeholder={'email'}
            value={val => setCreateEmail(val)}
            containerStyle={{
              width: '100%',
              marginBottom: 15,
            }}
            labelStyle={{
              fontSize: 20,
              fontWeight: '500',
            }}
            textStyle={{
              fontSize: 20,
              color: '#000',
            }}
          />

          <CustomTextInput
            label={'Password'}
            placeholder={'password'}
            value={val => setCreatePassword(val)}
            containerStyle={{
              width: '100%',
            }}
            labelStyle={{
              fontSize: 20,
              fontWeight: '500',
            }}
            textStyle={{
              fontSize: 20,
              color: '#000',
            }}
          />

          <CustomTextInput
            label={'Confirm Password'}
            placeholder={'confirm Password'}
            value={val => setConfirmPassword(val)}
            containerStyle={{
              width: '100%',
            }}
            labelStyle={{
              fontSize: 20,
              fontWeight: '500',
            }}
            textStyle={{
              fontSize: 20,
              color: '#000',
            }}
          />
        </View>

        <CustomButton
          label={'CREATE ACCOUNT'}
          containerStyle={{
            marginVertical: 20,
            width: '100%',
            backgroundColor: '#f79ed5',
            borderRadius: 10,
          }}
          textStyle={{
            color: '#ffffff',
            textAlign: 'center',
            fontWeight: '800',
            fontSize: 20,
          }}
          onPress={() => {
            if (createEmail === '' || createPassword === '' || confirmPassword === '') {
              Alert.alert('Incorrect Credentials', 'Please try again!');
              return;
            }
            if (createPassword !== confirmPassword) {
              Alert.alert('Password Mismatch', 'Passwords do not match!');
              return;
            }
            else {
              Alert.alert('Registration Successful', 'You can now login with your credentials!');
              navigation.navigate(ROUTES.LOGIN);
            }
          }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text>Not register yet?</Text>
          <TouchableOpacity
            style={{ marginLeft: 5 }}
            onPress={() => navigation.navigate(ROUTES.LOGIN)}
          >
            <Text style={{ color: '#719ada', fontWeight: '800' }}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default Register