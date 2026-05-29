import { useState, useEffect } from 'react';
import { Alert, Image, Platform, Text, TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';

import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { signInWithGoogle } from '../../utils/firebase';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';
import { USER_LOGIN_COMPLETED } from '../../app/actions';
import { userLogin, resetLogin } from '../../app/reducers/auth'; // ✅ added resetLogin
import type { RootState } from '../../app/reducers';


type AuthStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.REGISTER]: undefined;
};

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useSelector((state: RootState) => state.auth);

  // Handle login failure without navigating to a missing route
  useEffect(() => {
    if (isError) {
      dispatch(resetLogin()); // ✅ clears isError
      Alert.alert(
        'Login Failed',
        'Invalid credentials. Please try again!',
      );
    }
  }, [isError]);

  const cardStyle: ViewStyle = {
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
      default: {},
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

        <View style={{ alignItems: 'center', marginVertical: 10 }}>
          <Text style={{ color: '#666', fontSize: 16 }}>Or</Text>
        </View>

        <CustomButton
          label={'Sign in with Google'}
          containerStyle={{
            marginBottom: 20,
            width: '100%',
            backgroundColor: '#4285F4',
            borderRadius: 10,
          }}
          textStyle={{
            color: '#ffffff',
            textAlign: 'center',
            fontWeight: '600',
            fontSize: 18,
          }}
          loading={isLoading}
          onPress={async () => {
            const result = await signInWithGoogle();
            if (result.success) {
              if ((result as any).warning) {
                Alert.alert('Google Sign-In', (result as any).warning);
              }
              
              // Extract data from Google Sign-In response
              const firebaseUser = (result as any).firebaseUser;
              const userInfo = (result as any).userInfo;
              
              // Get idToken from userInfo (Google Sign-In response)
              const idToken = userInfo?.idToken;
              
              // Create payload with user data and token
              const payload = {
                token: idToken, // Use idToken for API authentication
                uid: firebaseUser?.uid,
                email: firebaseUser?.email,
                name: firebaseUser?.displayName,
                photoURL: firebaseUser?.photoURL,
                user: firebaseUser, // Keep full Firebase user object
              };
              
              console.log('[Login] Google sign-in success - payload:', payload);
              dispatch({ type: USER_LOGIN_COMPLETED, payload });
            } else {
              const raw = (result as any).rawError;
              const rawText = raw ? (typeof raw === 'string' ? raw : JSON.stringify(raw)) : '';
              Alert.alert('Google Sign-In Failed', result.error || rawText || 'Unknown error');
              console.error('[Login] Google sign-in failure:', result);
            }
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