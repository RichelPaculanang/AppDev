import { useState, useEffect } from 'react';
import { Alert, Image, Platform, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';
import { userRegister, resetRegister } from '../../app/reducers/auth';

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
  const [createUsername, setCreateUsername] = useState('');
  const [createPassword, setCreatePassword] = useState(''); 
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { isLoading, isError, registerMessage } = useSelector(state => state.auth);

  useEffect(() => {
    if (registerMessage && !isError) {
      Alert.alert('Registration Successful', registerMessage);
      dispatch(resetRegister());
      navigation.navigate(ROUTES.LOGIN);
    }
    if (isError && registerMessage) {
      Alert.alert('Registration Failed', registerMessage);
      dispatch(resetRegister());
    }
  }, [isError, registerMessage, navigation, dispatch]);

  const handleRegister = () => {

    console.log("REGISTER DATA:", createUsername, createPassword, confirmPassword );

    if (createUsername === '' || createPassword === '' || confirmPassword === '') {
      Alert.alert('Incomplete Form', 'Please fill in all fields!');
      return;
    }
    if (createPassword !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match!');
      return;
    }
    dispatch(userRegister({
      password: createPassword,
      username: createUsername
    }));
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' }}>
      <View style={cardStyle}>
        <Image
          source={require('../../assets/logo.png')}
          style={{
            width: 120,
            height: 120,
            marginBottom: 20,
            resizeMode: 'contain',
            alignSelf: 'center',
          }}
        />
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomTextInput
            label={'Username'}
            placeholder={'username'}
            value={createUsername}
            onChangeText={setCreateUsername}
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
            value={createPassword}
            onChangeText={setCreatePassword}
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
            value={confirmPassword}
            onChangeText={setConfirmPassword}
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
          onPress={handleRegister}
          loading={isLoading}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text>Already have an account?</Text>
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