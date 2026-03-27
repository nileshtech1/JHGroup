
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { BASE_URL, Reset_Password_Url } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

const url = `${BASE_URL}${Reset_Password_Url}`;

export const ForgetPassowrdApi = createAsyncThunk(
  'ForgetPassword',
  async (PostData) => {
    const headers = {
        "Content-Type": "application/json",
    }
    try {
      const response = await axios.post(url, PostData, {
        headers
      });

      const result = response.data;
      return result;
    } catch (error) {
      console.error("Network error:", error);
     throw error;
    }
  }
);