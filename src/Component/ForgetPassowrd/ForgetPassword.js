import React, {useState} from 'react';
import {View, Text, Alert, StatusBar, TouchableOpacity} from 'react-native';
import {TextInput, Button} from 'react-native-paper';
import Colors from '../../Assets/Style/Color';
import ConfirmationAlert from '../../ReusableComponent/ConfirmationAlert';
import axios from 'axios';
import {BASE_URL, Forget_Password_Url} from '../../Redux/NWConfig';
import ForgetPasswordStyle from '../../utils/Stylesheet/ForgetPasswordStyle';
import VectorIcon from '../../ReusableComponent/VectorIcon';
const successAnimation = require('../../Assets/Images/LottieAnimation/loginsuccessful.json');

const ForgotPassword = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [isModalToastVisible, setModalToastVisible] = useState(false);

  const closeModal = () => {
    setModalToastVisible(false);
  };
  const onPressOk = () => {
    navigation.navigate('Reset Password',{email});
    setModalToastVisible(false);
  };

  const handleForgetPassword = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && emailRegex.test(email)) {
      const url = BASE_URL + Forget_Password_Url;

      const headers = {
        'Content-Type': 'application/json',
      };
      const postData = {
        email_primary: email,
      };
      try {
        const response = await axios.post(url, postData, {headers});
        if (response.data.status === true) {
        setModalToastVisible(true);
        setTimeout(() => {
          onPressOk();
        }, 1000);
        }
      } catch (error) {
       Alert.alert("Incorrect Email", 'Please enter correct email...')
      }
    } else {
      // If the email is invalid, show an error
      Alert.alert('Please enter a valid email address.');
    }
  };

  return (
    <View style={ForgetPasswordStyle.container}>
      <StatusBar
          barStyle="light-content" 
          backgroundColor={Colors.grey_bg_Color}
        />
      <View style={ForgetPasswordStyle.headerWrapper}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={ForgetPasswordStyle.backButton}>
          <VectorIcon
            icon="MaterialIcons"
            name="arrow-back"
            size={24}
            color={Colors.white_text_color}
          />
        </TouchableOpacity>
        <Text style={ForgetPasswordStyle.headerTitle}>Forgot Password</Text>
      </View>

      <View style={ForgetPasswordStyle.contentContainer}>
      <Text style={ForgetPasswordStyle.title}>Forgot Password?</Text>
      <Text style={ForgetPasswordStyle.instructions}>
        Enter your registered email to receive reset instructions.
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        style={ForgetPasswordStyle.input}
        textColor={Colors.white_text_color}
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        outlineColor={Colors.gray_text_color}
        activeOutlineColor={Colors.blue_theme_Color}
        left={<TextInput.Icon icon={'email'} color={Colors.blue_theme_Color} />}
        theme={{
          colors: {
            onSurfaceVariant: Colors.gray_text_color,
            background: Colors.black_bg_Theme,
          },
        }}
      />

      {/* Recover Password button */}
      <Button
        buttonColor={Colors.blue_theme_Color}
        mode="contained"
        onPress={handleForgetPassword}
        style={ForgetPasswordStyle.button}
        contentStyle={ForgetPasswordStyle.buttonContent}
        labelStyle={ForgetPasswordStyle.buttonLabel}>
        Recover Password
      </Button>
      <ConfirmationAlert
        isVisible={isModalToastVisible}
        onClose={closeModal}
        onOK={onPressOk}
        successAnimation={successAnimation}
        message="User Verified..."
        showCancelButton={false}
      />
      </View>
    </View>
  );
};



export default ForgotPassword;
