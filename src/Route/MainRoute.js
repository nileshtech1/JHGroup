import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Login from '../Component/Login&registration/Login';
import GetStarted from '../Component/Login&registration/GetStarted';
import MainDrawerScreen from './MainDrawerRoute';
import Profile from '../Component/Profile/Profile';
import ForgetPassword from '../Component/ForgetPassowrd/ForgetPassword';
import ResetScreen from '../Component/ForgetPassowrd/ResetScreen';
import {useSelector} from 'react-redux';
import ConfirmationAlert from '../ReusableComponent/ConfirmationAlert';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const successAnimation = require('../Assets/Images/LottieAnimation/loginsuccessful.json');

const Stack = createStackNavigator();

const MainRoute = () => {
  const {LoginData, LoginLoading, isLoggedin} = useSelector(
    state => state.Login,
  );
  const [message, setMessage] = useState('Login Successful');
  const [isModalToastVisible, setModalToastVisible] = useState(false);
  const [isNavigated, setIsNavigated] = useState(false); 
  const {UserData} = useSelector(state => state.UserDetails);
  const errorMsg = "Access denied by Imunify360 bot-protection. IPs used for automation should be whitelisted"
  useEffect(() => {
    const storeToken = async () => {
      if (LoginData?.status === true) {
        await AsyncStorage.setItem('User', JSON.stringify(LoginData?.user));
        await AsyncStorage.setItem('Token', JSON.stringify(LoginData?.token));
      }
    };
    storeToken();
  }, [LoginData]);
  const onPressOk = () => {
    setModalToastVisible(false);
  };

  useEffect(() => {
    const handlePostLoginFlow = async () => {
      if (isLoggedin && !isNavigated && LoginData?.status === true) {
        requestContactPermission();
        const shouldShowPopup = await AsyncStorage.getItem(
          'showLoginSuccessPopup',
        );

        if (shouldShowPopup === 'true') {
          setModalToastVisible(true);
          setTimeout(async () => {
            setModalToastVisible(false);
            setIsNavigated(true);
            await AsyncStorage.removeItem('showLoginSuccessPopup');
          }, 1000);
          return;
        }

        setIsNavigated(true);
      } else if (LoginData?.message == errorMsg) {
        Alert.alert('Unable to login', 'Server issue');
      }
    };

    handlePostLoginFlow();
  }, [isLoggedin, isNavigated, LoginData]);

  const requestContactPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
      ]);

      const readGranted = granted['android.permission.READ_CONTACTS'] === PermissionsAndroid.RESULTS.GRANTED;
      const writeGranted = granted['android.permission.WRITE_CONTACTS'] === PermissionsAndroid.RESULTS.GRANTED;

      if (readGranted && writeGranted) {
        // console.log('✅ Contact permissions granted');
      } else {
        // console.warn('❌ Contact permissions denied');
      }
    } catch (err) {
      console.warn('Permission error:', err);
    }
  }
};


  return (
    <NavigationContainer>
      <ConfirmationAlert
        isVisible={isModalToastVisible}
        onOK={onPressOk}
        successAnimation={successAnimation}
        message={message}
        showCancelButton={false}
      />
      {isLoggedin && isNavigated ? (
        <Stack.Navigator screenOptions={{headerShown: true}}>
          <Stack.Screen
            name="DashboardDrawer"
            component={MainDrawerScreen}
            options={{headerShown: false, animation: 'fade'}}
          />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator screenOptions={{headerShown: true}}>
          {/* <Stack.Screen
            name="GetStarted"
            component={GetStarted}
            options={{headerShown: false, animation: 'fade'}}
          /> */}
          <Stack.Screen
            name="Login"
            component={Login}
            options={{headerShown: false, animation: 'fade'}}
          />
          <Stack.Screen
            name="Forgot Password"
            component={ForgetPassword}
            options={{
              headerShown: false,
              animation: 'fade',
            }}
          />

          <Stack.Screen
            name="Reset Password"
            component={ResetScreen}
            options={{
              headerShown: false,
              animation: 'fade',
            }}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

export default MainRoute;
