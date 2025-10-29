import firestore, { doc } from '@react-native-firebase/firestore';
import { use } from 'react';

import storage from '@react-native-firebase/storage';
import { getAuth } from '@react-native-firebase/auth';

export const addUserData = async(userData) => {
  try {
    const auth = getAuth();
    const uid = auth.currentUser.uid;
    await firestore().collection('usersDetail').doc(uid).collection('userInfo').add(userData);
    
    
  } catch (err) {
    throw new Error(err.message);
  }
};

export const getUserData = async () => {
  try {
    const auth = getAuth();
    const uid = auth.currentUser.uid;
    const usersnapshort = await firestore()
      .collection('usersDetail')
      .doc(uid).collection('userInfo')
      .get();
   const userData =  usersnapshort.docs.map((data)=>({id: data.id,...data.data()}))
   return userData 
  } catch (err) {
    throw new Error(err.message);
  }
};

export const deleteUserdetail = async (id) => {
  try {
    const auth = getAuth();
    const uid = auth.currentUser.uid;

    await firestore()
      .collection('usersDetail')
      .doc(uid)
      .collection('userInfo')
      .doc(id)
      .delete();
    
  } catch (err) {
    throw new Error(err.message);
  }
};

export const deleteUserfile = async ( url) => {
  try {
    const ref_for_delete = storage().refFromURL(url);
    await ref_for_delete.delete();
  } catch (err) {
    throw new Error(err.message);
  }
};
