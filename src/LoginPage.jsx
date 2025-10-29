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
  ToastAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import Gradient from './component/Gradient';
import { SignInUser } from './database/auth';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithCredential,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { ActivityIndicator } from 'react-native-paper';
const LoginPage = ({ navigation }) => {
  const [loading, setLoading] = useState(true);

  const [hidepassword, changehidepasswordstate] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        setLoading(false);
        navigation.navigate('MainScreen');
      } else {
        setLoading(false);
        console.log('BHAI LOGIN KR DE PLEASE ');
      }
    });
    return () => unsubscribe();
  }, [navigation]);

  const loginUser = async (email, password) => {
    console.log('Bhia ye function call hi nahi ho rha hai ');
    if (!email || !password) {
      console.log('bhai function yaha tak ');
      Alert.alert('Error', 'Please Enter the data in Input Field');
      return;
    } else if (!email && !password) {
      Alert.alert('Error', 'Please Enter the data');
      return;
    }

    try {
      const { EmailVerified } = await SignInUser(email, password);
      if (!EmailVerified) {
        Alert.alert('Verification', 'Email not verified');
        return;
      } else {
        ToastAndroid.show('Logged In Succesfully', ToastAndroid.SHORT);
        setEmail('');
        setPassword('');
        navigation.navigate('MainScreen');
      }
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={style.container}
    >
      <Gradient>
        <SafeAreaView>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            {loading ? (
              <ActivityIndicator color="#004A6D" size={100} />
            ) : (
              <View style={style.mainView}>
                <Image
                  style={style.img}
                  source={require('../src/assets/icon_image.png')}
                />

                <View style={style.inputcontaineremail}>
                  <Ionicons
                    name="person"
                    size={30}
                    color="black"
                    style={style.iconemailandlock}
                  />
                  <TextInput
                    placeholder="Enter Email"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>

                <View style={style.inputcontainerpassword}>
                  <View style={{ flexDirection: 'row' }}>
                    <Ionicons
                      name="lock-closed"
                      size={28}
                      color="black"
                      style={style.iconemailandlock}
                    />
                    <TextInput
                      placeholder="Enter Password"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={hidepassword}
                    />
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

                <TouchableOpacity onPress={() => loginUser(email, password)}>
                  <View style={style.btnLogin}>
                    <Text style={style.logintxt}>Login</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigation.navigate('RegisterPage')}
                >
                  <Text style={style.registertxt}>
                    Don't have an account?Register
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('ForgetPassword')}
                >
                  <Text style={style.forgetpasswordtxt}>Forget Password?</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableWithoutFeedback>
        </SafeAreaView>
      </Gradient>
    </KeyboardAvoidingView>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainView: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'transparent',
  },
  inputemail: {
    height: 60,

    margin: 20,
    borderWidth: 2,
    borderColor: '#131212ff',
    borderRadius: 6,
    width: 300,
  },
  inputpassword: {
    height: 60,

    margin: 20,
    borderWidth: 2,
    borderColor: '#070101ff',
    borderRadius: 6,
    width: 300,
  },
  inputcontaineremail: {
    flexDirection: 'row',
    height: 60,

    margin: 20,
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

    fontSize: 52,
    fontWeight: 'bold',
  },
  iconemailandlock: {
    padding: 10,
  },
  btnLogin: {
    margin: 20,
    borderRadius: 10,
    height: 60,
    width: 300,
    textAlign: 'center',

    backgroundColor: '#004A6D',
  },
  logintxt: {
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
    marginTop: 35,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
export default LoginPage;
