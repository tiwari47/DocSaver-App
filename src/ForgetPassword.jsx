import {
  View,
  Text,
  StyleSheet,
  Keyboard,
  Image,
  TouchableWithoutFeedback,
  TextInput,
  TouchableOpacity,
  Alert,
  ToastAndroid,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@react-native-vector-icons/ionicons';

import Gradient from './component/Gradient';
import { resetPassword } from './database/auth';
const ForgetPassword = ({navigation}) => {
  const [email,setEmail ] = useState('')
  const userPasswordReset = async(email)=>{
      if(!email){
           Alert.alert("Error",'Please Enter your Email');
           return
      }
     try{
        await resetPassword(email)
        ToastAndroid.show("Check Your Email",ToastAndroid.LONG)
     }catch(err){
       Alert.alert("Error",err.message)
     }
  }
  return (
    <Gradient>
      <SafeAreaView>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={style.mainView}>
            <Image source={require('../src/assets/icon_image.png')} />
            <View style={style.inputcontaineremail}>
              <Ionicons
                name="mail"
                size={30}
                color="black"
                style={style.iconemail}
              />
              <TextInput placeholder="Enter Email"  value={email} onChangeText={setEmail}  />
            </View>
            <TouchableOpacity onPress={()=>userPasswordReset(email)}>

           
            <View style={style.btnSubmit}>
              <Text style={style.submittxt}>Reset</Text>
            </View>
             </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate("LoginPage")}>
              <Text style={style.signIntxt}>Already have an Account? SignIn </Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </Gradient>
  );
};

const style = StyleSheet.create({
  mainView: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },

  inputcontaineremail: {
    flexDirection: 'row',
    height: 60,

    marginTop: 70,
    borderWidth: 2,
    borderColor: 'gray',
    borderRadius: 6,
    width: 300,

    fontSize: 52,
    fontWeight: 'bold',
  },
  iconemail: {
    padding: 10,
  },
  btnSubmit: {
    margin: 20,
    borderRadius: 10,
    height: 60,
    width: 300,
    textAlign: 'center',

    backgroundColor: '#004A6D',
  },
  submittxt: {
    textAlign: 'center',
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
    padding: 10,
  },
  signIntxt: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 15,
  },
});
export default ForgetPassword;
