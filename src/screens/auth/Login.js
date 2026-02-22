import { useState } from 'react';
import { Alert, Platform, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';

const Login = () => {
  // GETTER //SETTER
  const [emailAdd, setEmailAdd] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation();

  //   useEffect(() => {}, [emailAdd, password]);

  const cardStyle = {
    backgroundColor: '#e6dae0',
    borderRadius: 8,
    padding: 28,
    width: '85%',
    maxWidth:300,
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
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomTextInput
            label={'Email Address'}
            placeholder={'email address'}
            value={val => setEmailAdd(val)}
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
            value={val => setPassword(val)}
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
          label={'LOGIN'}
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
            if (emailAdd === '' && password === '') {
              Alert.alert('Incorrect Credentials', 'Please try again!');
              return;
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