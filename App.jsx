import React, { useEffect } from 'react';
import LoginPage from './src/LoginPage';
import RegisterPage from './src/RegisterPage';
import ForgetPassword from './src/ForgetPassword';
import ProfileUpdate from './src/ProfileUpdate';
import MainScreen from './src/MainScreen';
import AddDocument from './src/AddDocument';
import { Alert, PermissionsAndroid, Platform, StyleSheet, ToastAndroid, TouchableOpacity } from 'react-native';
import DocumentScreen from './src/DocumentScreen';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import RNFS from "react-native-fs";
import SplashScreen from 'react-native-splash-screen'
const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(()=>{
     SplashScreen.hide()
  },[])
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginPage">
        <Stack.Screen
          name="LoginPage"
          component={LoginPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="RegisterPage"
          component={RegisterPage}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ForgetPassword"
          options={{ headerShown: false }}
          component={ForgetPassword}
        />
        <Stack.Screen
          name="MainScreen"
          options={{
            headerShown: false,
          }}
          component={MainScreen}
        />
        <Stack.Screen
          name="AddDocument"
          component={AddDocument}
          options={{
            headerStyle: {
              backgroundColor: '#004A6D',
            },
            headerTintColor: '#fff',

            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="Settings"
          component={ProfileUpdate}
          options={{
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#004A6D',
            },
            headerTintColor: '#FFF',
          }}
        />
        <Stack.Screen
          name="DocumentScreen"
          component={DocumentScreen}
          options={({ route }) => ({
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: '#004A6D',
            },
            headerTintColor: '#FFF',
            headerRight: () => (
              <TouchableOpacity
                onPress={() =>
                 {   
                   const { url, type,fileName } = route.params;
                     const downloadFile = async()=>{
                       try{
                          if(Platform.Version < 29){
                             const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
                             if( granted !== PermissionsAndroid.RESULTS.GRANTED){
                               Alert.alert("Permission Denied");
                               return;

                             }

                          }
                             ToastAndroid.show('Downloading...', ToastAndroid.SHORT)
                      const downloadDest = `${RNFS.DownloadDirectoryPath}/${fileName}`

                      const fileExists = await RNFS.exists(downloadDest)
                      if(fileExists){
                         ToastAndroid.show("File Already Exist",ToastAndroid.SHORT)
                         return;
                      }

                      const options = {fromUrl: url,toFile: downloadDest }
                      const ret = RNFS.downloadFile(options)
                      await ret.promise;
                     ToastAndroid.show('Downloaded', ToastAndroid.SHORT)
                       }catch(err){
                            Alert.alert("Error", err.message);
                       }
                     }
                   
                     downloadFile()
                  }
                
                }
              >
                <Ionicons
                  name="arrow-down-circle-outline"
                  size={30}
                  color="white"
                />
              </TouchableOpacity>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});

export default App;
