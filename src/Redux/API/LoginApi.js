
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Alert } from 'react-native';
import axios from 'axios';
import { BASE_URL,Login_Url } from '../NWConfig';

const url = `${BASE_URL}${Login_Url}`;

export const LoginApi = createAsyncThunk(
  'Login',
  async (PostData) => {
    const header = {
        "Content-Type" : "application/json"
    }
    try {
      
      const response = await axios.post(url,PostData,{header});
      const result = response.data;
      // console.log('LoginApi Response:', response.data);
      
      return result;
    } catch (error) {
      // Alert.alert('Authentication Error', 'Invalid Credentials');
      throw error;
    }
  }
);