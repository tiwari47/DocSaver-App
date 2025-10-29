import { Alert, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Gradient from './component/Gradient';
import { TextInput } from 'react-native-paper';
import { logoutUser } from './database/auth';

const ProfileUpdate = ({navigation}) => {
  const logout = async()=>{
      try{
           await logoutUser()
           ToastAndroid.show("LogOut Successfully",ToastAndroid.SHORT)
           navigation.navigate('LoginPage')
      }catch(err){
          Alert.alert('Error',err.message)
      }
  }
  return (
    <Gradient>
      <View style={styles.mainview}>
        <TextInput
        
          readOnly= {true}
          mode="flat"
          activeUnderlineColor="black"
          placeholder="vikash RN dev"
          style={styles.inputfield}
         
          left={
            <TextInput.Icon size={32} icon={'account-edit'} color={'black'} />
          }
        />
        <TextInput
          readOnly="true"
          style={styles.inputfield}
          placeholder="vikashti758@gmail.com"
          left={<TextInput.Icon size={32} color={'black'} icon={'email'} />}
        />

        <TouchableOpacity onPress={()=>logout()}>
          <TextInput
            readOnly="true"
            style={styles.inputfield}
            placeholder="Log out"
            left={<TextInput.Icon size={32} color={'black'} icon={'logout'} />}
          />
        </TouchableOpacity>
      </View>
    </Gradient>
  );
};

export default ProfileUpdate;

const styles = StyleSheet.create({
  mainview: {
    margin: 20,
    gap: 40,
  },
  inputfield: {
    backgroundColor: 'white',

    elevation: 1.5,
  },
});
