import React, { useEffect, useState } from 'react';
import {View, Text, StyleSheet, TouchableOpacity, StatusBar, ActivityIndicator} from 'react-native';
import Colors from '../../Assets/Style/Color';
import LottieView from 'lottie-react-native';
import {Button} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { LoginApi } from '../../Redux/API/LoginApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserDetailsApi } from '../../Redux/API/GetUserDetailsApi';
const cleaning = require('../../Assets/Images/LottieAnimation/Cleaning.json');
const verify = require('../../Assets/Images/verify.png')

const GetStarted = ({navigation}) => {
  const dispatch = useDispatch();
  const [sessionFetched, setSessionFetched] = useState(false);
  const { LoginLoading, isLoggedin } = useSelector(state => state.Login);

  useEffect(() => {
    const fetchAndNavigate = async () => {
      try {
        const loginDataString = await AsyncStorage.getItem('userLoginData');
        if (loginDataString) {
          const loginData = JSON.parse(loginDataString);
          if (loginData && loginData != undefined && !sessionFetched) {
            try {
              dispatch(LoginApi(loginData)).then( async(data) => {
                if (data.payload.status === true) {
                  await AsyncStorage.setItem('User', JSON.stringify(data.payload?.user));
                  await AsyncStorage.setItem('Token', JSON.stringify(data.payload?.token));
                  dispatch(UserDetailsApi(data.payload?.token));
                }
              });
            } catch (error) {
              console.error('Error getting token:', error);
              await AsyncStorage.removeItem('userLoginData');
              await AsyncStorage.removeItem('Token');
              await AsyncStorage.removeItem('User'); 
              navigation.navigate('DashboardDrawer');
            }
          }
        } else {
          navigation.navigate('GetStarted');
        }
      } catch (error) {
        console.error('Error retrieving login data:', error);
        navigation.navigate('GetStarted'); 
      } finally {
        setSessionFetched(false); 
      }
    };

    fetchAndNavigate();
  }, [dispatch, navigation, sessionFetched]);
  return (
    <View style={styles.container}>
       <StatusBar
          barStyle="light-content" 
          backgroundColor={Colors.black_bg_Theme}
        />
      <View style={styles.backgroundCircle} />
      <View style={styles.backgroundCircle1} />
      <View style={styles.titleContainer}>
        <Text style={styles.Title}>Best Helping Hands For You</Text>
      </View>
      <View style={styles.subtitleContainer}>
        <Text style={styles.subTitle}>We Give Best Service To You</Text>
      </View>

      <LottieView
        source={cleaning}
        autoPlay
        loop={true}
        speed={8}
        style={styles.animation}
      />
      <Button
        mode="contained"
        style={styles.button}
        buttonColor={Colors.theme_background_dark}
        onPress={() => navigation.navigate('Login')}
        icon={verify}>
        Get Started
      </Button>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', position : 'absolute' }}>
      {LoginLoading && <ActivityIndicator color={Colors.Neon_Blue_Theme_Color} size={100} />}
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  video: {
    width: '100%', 
    height: 250, 
    marginBottom: 20, 
  },
  button: {
    backgroundColor: Colors.blue_theme_Color, 
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 40,
    elevation : 6,
    borderWidth : 0.5,
    borderColor : '#ccc'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  backgroundCircle: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 350,
    height: 350,
    borderRadius: 225,
    backgroundColor: Colors.Neon_Lavender_theme_Color,
  },
  backgroundCircle1: {
    position: 'absolute',
    left: 140,
    bottom: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.Neon_Lavender_theme_Color,
  },
  titleContainer: {
    bottom: 50,
    right: 50,
    width: 200,
    textAlign: 'center',
  },
  Title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'serif',
    color: Colors.black_text_color,
  },
  subtitleContainer: {
    bottom: 50,
    right: 50,
    width: 200,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'serif',
    color: Colors.black_text_color,
  },
  animation: {
    width: '100%',
    height: 300,
    // marginBottom: 20,
  },
});

export default GetStarted;
