import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import LoginStyle from './LoginStyle';
import {useNavigation} from '@react-navigation/native';
import Colors from '../../Assets/Style/Color';
import {useDispatch, useSelector} from 'react-redux';
import {LoginApi} from '../../Redux/API/LoginApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {UserDetailsApi} from '../../Redux/API/GetUserDetailsApi';
import {TextInput} from 'react-native-paper';

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginFailed, setLoginFailed] = useState(false);

  const {LoginLoading} = useSelector(state => state.Login);
  const dispatch = useDispatch();

  const [sessionFetched, setSessionFetched] = useState(false);
  const isSubmitting = LoginLoading;

  useEffect(() => {
    const fetchAndNavigate = async () => {
      try {
        const loginDataString = await AsyncStorage.getItem('userLoginData');
        if (loginDataString) {
          const loginData = JSON.parse(loginDataString);
          if (loginData && loginData !== undefined && !sessionFetched) {
            try {
              dispatch(LoginApi(loginData)).then(async data => {
                if (data?.payload?.status === true) {
                  await AsyncStorage.setItem(
                    'User',
                    JSON.stringify(data.payload?.user),
                  );
                  await AsyncStorage.setItem(
                    'Token',
                    JSON.stringify(data.payload?.token),
                  );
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
          navigation.navigate('Login');
        }
      } catch (error) {
        console.error('Error retrieving login data:', error);
        navigation.navigate('Login');
      } finally {
        setSessionFetched(false);
      }
    };

    fetchAndNavigate();
  }, [dispatch, navigation, sessionFetched]);

  const handleLogin = () => {
    let valid = true;
    setLoginFailed(false);


    if (!email) {
      setEmailError('Email is required');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) return;

    const postData = {email, password};

    try {
      AsyncStorage.setItem('userLoginData', JSON.stringify(postData));
    } catch (error) {
      console.error('Error saving login data:', error);
    }

    dispatch(LoginApi(postData)).then(async data => {
      if (data?.payload?.status === true) {
        await AsyncStorage.setItem('showLoginSuccessPopup', 'true');
        await AsyncStorage.setItem('User', JSON.stringify(data.payload?.user));
        await AsyncStorage.setItem(
          'Token',
          JSON.stringify(data.payload?.token),
        );
        dispatch(UserDetailsApi(data.payload?.token));
      } else {
        // Alert.alert('Login Failed', 'Invalid email or password');
        setLoginFailed(true);

      }
    });
  };

  return (
    <View style={LoginStyle.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.black_bg_Theme}
      />
      <View style={LoginStyle.logoContainer}>
          <Image
            source={require('../../Assets/Images/Logo-jhNew1.png')}
            style={LoginStyle.image}
            resizeMode="contain"
          />
      </View>
      <View style={LoginStyle.titleContainer}>
        <Text style={LoginStyle.title}>Cleaning Services</Text>
        <Text style={LoginStyle.subtitle}>
          Breathe Easier, See Clearer & Attract More Customers
        </Text>
      </View>
      {loginFailed && (
        <Text style={LoginStyle.mainErrorText}>Invalid email or password</Text>
      )}
      <View style={LoginStyle.inputContainer}>
        {/* Email Input Field with Icon */}

        <TextInput
          label="Email"
          value={email}
          onChangeText={text => {
            setEmail(text);
            if (emailError) setEmailError('');
          }}
          editable={!isSubmitting}
          style={LoginStyle.input}
          textColor={Colors.white_text_color}
          error={!!emailError}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          outlineColor={Colors.gray_text_color}
          activeOutlineColor={Colors.blue_theme_Color}
          left={
            <TextInput.Icon icon={'email'} color={Colors.blue_theme_Color} />
          }
          theme={{
            colors: {
              onSurfaceVariant: Colors.gray_text_color,
              background: Colors.black_bg_Theme,
            },
          }}
        />
        {emailError ? (
          <Text style={LoginStyle.errorText}>{emailError}</Text>
        ) : null}

        {/* Password Input Field with Icon */}
        <TextInput
          label="Password"
          value={password}
          onChangeText={text => {
            setPassword(text);
            if (passwordError) setPasswordError('');
          }}
          editable={!isSubmitting}
          style={LoginStyle.input}
          textColor={Colors.white_text_color}
          mode="outlined"
          secureTextEntry={!isPasswordVisible}
          error={!!passwordError}
          autoCapitalize="none"
          outlineColor={Colors.gray_text_color}
          activeOutlineColor={Colors.blue_theme_Color}
          left={<TextInput.Icon icon="lock" color={Colors.blue_theme_Color} />}
          right={
            <TextInput.Icon
              icon={isPasswordVisible ? 'eye' : 'eye-off'}
              color={Colors.blue_theme_Color}
              onPress={() => setPasswordVisible(!isPasswordVisible)}
            />
          }
          theme={{
            colors: {
              onSurfaceVariant: Colors.gray_text_color,
              background: Colors.black_bg_Theme,
            },
          }}
        />

        {passwordError ? (
          <Text style={LoginStyle.errorText}>{passwordError}</Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={LoginStyle.forgotPasswordContainer}
        disabled={isSubmitting}
        onPress={() => navigation.navigate('Forgot Password')}>
        <Text style={LoginStyle.forgotPasswordText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        style={[LoginStyle.button, isSubmitting && LoginStyle.buttonDisabled]}
        onPress={handleLogin}
        disabled={isSubmitting}>
        <View style={LoginStyle.buttonContent}>
          {isSubmitting ? (
            <>
              <ActivityIndicator
                size="small"
                color={Colors.white_text_color}
                style={LoginStyle.buttonLoader}
              />
              <Text style={LoginStyle.buttonText}>Logging in...</Text>
            </>
          ) : (
            <Text style={LoginStyle.buttonText}>Login</Text>
          )}
        </View>
      </TouchableOpacity>
      {LoginLoading && (
        <View style={LoginStyle.loaderContainer}>
          <View style={LoginStyle.loaderCard}>
            <ActivityIndicator
              color={Colors.Neon_Blue_Theme_Color}
              size="large"
            />
            <Text style={LoginStyle.loaderTitle}>Signing you in</Text>
            <Text style={LoginStyle.loaderSubtitle}>
              Please wait while we verify your credentials.
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Login;
