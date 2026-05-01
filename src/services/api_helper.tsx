import axios from 'axios';
import { getTokenAsyncStorage, setTokenAsyncStorage } from './auth_helper';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigationRef } from '../component/navigations/RootNavigation';
import { CommonActions } from '@react-navigation/native';
import { strings } from '../utils/strings';
import { globalEventEmitter } from '../component/navigations/EventEmitter';

export const API_URL = 'https://silver.fieldkonnect.io';


const axiosApi = axios.create({ baseURL: API_URL });

axiosApi.interceptors.request.use(async function (config: any) {
  // var authToken = stateData.token;
  // var authData = JSON.parse(stateData);
  // const token = authData.token;
  const token = await getTokenAsyncStorage();
  // config.headers.Authorization = `Bearer ${  .parse(token)}`;
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
axiosApi.interceptors.response.use(
  response => response,
  error => Promise.reject(error),
);
// axiosApi.interceptors.request.use(async function (config: any) {
//   const token = await getTokenAsyncStorage();
//   config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// axiosApi.interceptors.response.use(
//   response => response,
//   async error => {
//     if (error.response?.status === 401) {
//       await AsyncStorage.clear();
//       globalEventEmitter.emit('logout');
//     }

//     return Promise.reject(error);
//   }
// );


export async function get(url: string, config = {}) {
  return await axiosApi.get(url, { ...config }).then(response => response.data);
}
export async function postparam(url: string, config = {}) {
  return await axiosApi.post(url, { ...config }).then(response => response.data);
}
export async function post(url: string, data: any, config = {}) {
  return axiosApi
    .post(url, { ...data }, { ...config })
    .then(response => response?.data);
}
export async function put(url: string, data: any, config = {}) {
  return axiosApi
    .put(url, { ...data }, { ...config })
    .then(response => response?.data);
}


