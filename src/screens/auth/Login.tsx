import { useState, useEffect } from 'react';
import { Alert, Image, Platform, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';
import { userLogin, resetLogin } from '../../app/reducers/auth'; // ✅ added resetLogin

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector(state => state.auth);

  // ✅ Success — navigate to Home
  useEffect(() => {
    if (data) {
      navigation.navigate(ROUTES.HOME);
    }
  }, [data]);

  // ❌ Error — navigate to ErrorPage
  useEffect(() => {
    if (isError) {
      dispatch(resetLogin()); // ✅ clears isError
      navigation.navigate(ROUTES.ERROR, {
        errorCode: '401',
        errorMessage: 'Invalid credentials. Please try again!',
      });
    }
  }, [isError]);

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
            placeholderTextColor={'#c71a1a'}
            value={username}
            onChangeText={setUsername}
            containerStyle={{ width: '100%', marginBottom: 15 }}
            labelStyle={{ fontSize: 20, color: '#16c0b2', fontWeight: '230' }}
            textStyle={{ fontSize: 18, color: '#5c0328' }}
          />

          <CustomTextInput
            label={'Password'}
            placeholder={'password'}
            value={password}
            onChangeText={setPassword}
            containerStyle={{ width: '100%' }}
            labelStyle={{ fontSize: 20, color: '#16c0b2', fontWeight: '500' }}
            textStyle={{ fontSize: 18, color: '#5c0328' }}
          />
        </View>

        <CustomButton
          label={'LOGIN'}
          loading={isLoading} // ✅ added loading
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
            if (username === '' || password === '') {
              Alert.alert('Incorrect Credentials', 'Please fill in all fields!');
              return;
            }
            dispatch(userLogin({ username, password }));
          }}
        />

        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text>Not register yet?</Text>
          <TouchableOpacity
            style={{ marginLeft: 5 }}
            onPress={() => navigation.navigate(ROUTES.REGISTER)}
          >
            <Text style={{ color: '#719ada', fontWeight: '800' }}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Login;