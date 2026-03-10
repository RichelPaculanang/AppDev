import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { IMG, ROUTES } from '../utils';

import { useDispatch } from 'react-redux';
import { resetLogin } from '../app/reducers/auth';

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return (
  
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
     <Text style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 20 }}>HomeScreen</Text>

      <Image
        source={IMG.LOGO}
        style={{
          width: 250,
          height: 250,
          marginBottom: 30,
        }}
      />

      <TouchableOpacity
        onPress={() => {
          dispatch(resetLogin());
        }}
      >
        <View
          style={{
            padding: 20,
            backgroundColor: 'purple',
            borderRadius: 10,
          }}
        >
          <Text style={{ fontSize: 28, color: 'white' }}>LOGOUT</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;