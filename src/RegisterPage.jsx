import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import Gradient from './component/Gradient';
import {registerUser} from './database/auth' 

const RegisterPage = ({navigation}) => {

  const [hidepassword, changehidepasswordstate] = useState(true);
  const [hideconfirmpassword,changehideconfirmpassword] = useState(true);
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState('');
   const SignUpUser = async(email,password)=>{
       if(!name || !email || !password || !confirmPassword){
            Alert.alert("error","Please fill all Input field")
            return 
       }else if ( password != confirmPassword){
         Alert.alert("Error" ,"Password don't match ")
         return 
       }
           try{
                await registerUser(email,password)
                console.log("kaam ho gaya hai")
                Alert.alert("SignUp","Verfication link had been send to your E-mail ")
                setEmail('')
                setPassword('')
                setConfirmPassword('')
                setName('')
                navigation.navigate('LoginPage')
               
           }
           catch(err){
            console.log(err.message);
             Alert.alert(err.message)
           }
   }
  return (
    <KeyboardAvoidingView  
       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
       style={style.container}
    >

    
    <Gradient>
    <SafeAreaView>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={style.mainView}>
          <Image
            
            source={require('../src/assets/icon_image.png')}
          />
          <View style={style.inputcontaineremail}>
            <Ionicons
              name="person"
              size={30}
              color="black"
              style={style.iconemailandlock}
            />
            <TextInput value={name} autoCapitalize={true} onChangeText={setName} placeholder="Enter your Name" />
          </View>
          <View style={style.inputcontaineremail}>
            <Ionicons
              name="mail"
              size={30}
              color="black"
              style={style.iconemailandlock}
            />
            <TextInput placeholder="Enter your Email" keyboardType='email-address' value={email} onChangeText={setEmail} />
          </View>
          <View style={style.inputcontainerpassword}>
            <View style={{ flexDirection: 'row' }}>
              <Ionicons
                name="lock-closed"
                size={28}
                color="black"
                style={style.iconemailandlock}
              />
              <TextInput placeholder="Enter Password"  value={password} onChangeText={setPassword} secureTextEntry={hidepassword}/>
            </View>

            <TouchableOpacity
              onPress={() => changehidepasswordstate(!hidepassword)}
            >
              {hidepassword ? (
                <Ionicons
                  name="eye-off-sharp"
                  size={28}
                  color="black"
                  style={{ padding: 10 }}
                />
              ) : (
                <Ionicons
                  name="eye-sharp"
                  size={28}
                  color="black"
                  style={{ padding: 10 }}
                />
              )}
            </TouchableOpacity>
          </View>
          <View style={style.inputcontainerpassword}>
            <View style={{ flexDirection: 'row' }}>
              <Ionicons
                name="lock-closed"
                size={28}
                color="black"
                style={style.iconemailandlock}
              />
              <TextInput placeholder="Enter Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword}  secureTextEntry={hideconfirmpassword} />
            </View>

            <TouchableOpacity
              onPress={() => changehideconfirmpassword(!hideconfirmpassword)}
            >
              {hideconfirmpassword ? (
                <Ionicons
                  name="eye-off-sharp"
                  size={28}
                  color="black"
                  style={{ padding: 10 }}
                />
              ) : (
                <Ionicons
                  name="eye-sharp"
                  size={28}
                  color="black"
                  style={{ padding: 10 }}
                />
              )}
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={()=>SignUpUser(email,password)} >

         
          <View style={style.btnSignUp}>
            <Text style={style.signuptxt}>SignUp</Text>
          </View>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>navigation.navigate("LoginPage")}>
                <Text style={style.signIntxt}>Already have an Account? SignIn </Text>
           </TouchableOpacity>

          <TouchableOpacity onPress={()=>navigation.navigate("ForgetPassword")}>
            <Text style={style.forgetpasswordtxt}>Forget Password?</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
    </Gradient>
    </KeyboardAvoidingView>
  );
};

const style = StyleSheet.create({
  container:{
     flex: 1,
  },
  mainView: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  inputemail: {
    height: 60,

    margin: 10,
    borderWidth: 2,
    borderColor: '#131212ff',
    borderRadius: 6,
    width: 300,
  },
  inputpassword: {
    height: 60,

    margin: 10,
    borderWidth: 2,
    borderColor: '#070101ff',
    borderRadius: 6,
    width: 300,
  },
  inputcontaineremail: {
    flexDirection: 'row',
    height: 60,

    marginTop: 10,
    borderWidth: 2,
    borderColor: 'gray',
    borderRadius: 6,
    width: 300,

    fontSize: 52,
    fontWeight: 'bold',
  },
  inputcontainerpassword: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'space-between',

    borderWidth: 2,
    borderColor: 'gray',
    borderRadius: 6,
    width: 300,
    marginTop:10,
    fontSize: 52,
    fontWeight: 'bold',
  },
  iconemailandlock: {
    padding: 10,
  },
  btnSignUp: {
    margin: 20,
    borderRadius: 10,
    height: 60,
    width: 300,
    textAlign: 'center',

    backgroundColor: '#004A6D',
  },
  signuptxt: {
    textAlign: 'center',
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
    padding: 10,
  },
  registertxt: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgetpasswordtxt: {
    marginTop: 1,
    fontSize: 15,
    fontWeight: 'bold',
  },
  signIntxt:{
    fontWeight: "bold",
    fontSize: 15,  
     marginBottom: 15,
  }
});
export default RegisterPage;
