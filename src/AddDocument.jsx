
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import Gradient from './component/Gradient';
import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';
import { FAB, TextInput } from 'react-native-paper';
import RNFS from 'react-native-fs';
import storage from '@react-native-firebase/storage';
import {addUserData} from './database/storage'
import firestore from '@react-native-firebase/firestore'

const AddDocument = ({ navigation }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');     
  const [subtitle, setSubtitle] = useState(''); 
  const [isUploading, setIsUploading] = useState(false);
  const [fileError, setFileError] = useState('');
   const now = new Date(); // current date & time

const date = now.getDate();        // 1–31
const month = now.getMonth() + 1;  // 0–11 (so +1 karna hoga)
const year = now.getFullYear();    // e.g. 2025

const current_date = `${date}-${month}-${year}`;



    
  const validateForm = () => {
    if (!file) {
      setFileError('Please select a file');
      return false;
    }
    
    if (!title.trim()) {
      ToastAndroid.show('Please enter a title', ToastAndroid.SHORT);
      return false;
    }
    
    if (!subtitle.trim()) {
      ToastAndroid.show('Please enter a subtitle', ToastAndroid.SHORT);
      return false;
    }
    
    setFileError('');
    return true;
  };

  const uploadDoc = async () => {
    if (!validateForm()) return;
    
    setIsUploading(true);
    try {

      const destPath = `${RNFS.TemporaryDirectoryPath}/${file.name}`;
      await RNFS.copyFile(file.uri, destPath);
      const filePath = 'file://' + destPath; 
      
      // Create a unique filename to avoid overwrites
      const randomNumber = Math.floor(Math.random()*1000);
      const uniqueFileName = `${randomNumber}_${file.name}`;
      
      const docReference = storage().ref(uniqueFileName);    
      await docReference.putFile(filePath);
      const downloadURL = await docReference.getDownloadURL();
      const  filetype = file.name.split('.')
      let  data = {
        title: title,
        subtitle: subtitle,
        docURL: downloadURL,
        addeddate: current_date,
        documentType: filetype[1],
        fileName: file.name,
      }
      
      await addUserData(data)
      setTitle('')
      setSubtitle('')
      setFile(null)
      ToastAndroid.show('Document Uploaded Successfully',ToastAndroid.SHORT)
      
      
      console.log("the download url is ",downloadURL)
      console.log("the doc reference", docReference)
  
    } catch (err) {
    
     console.log(err.message)
    } finally {
      setIsUploading(false);
    }
  };

  const selectdoc = async () => {
    try {
      const [selectedFile] = await pick({
        allowMultiSelection: false,
        type: [types.images, types.pdf],
      });

      if (!selectedFile) {
        ToastAndroid.show('No file selected', ToastAndroid.SHORT);
        return;
      }

      // Check file size (limit to 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB in bytes
      if (selectedFile.size > maxSize) {
        Alert.alert('Error', 'File size exceeds 10MB limit');
        return;
      }

      if (selectedFile.hasRequestedType === false) {
        ToastAndroid.show('Invalid file type', ToastAndroid.SHORT);
        return;
      }

      setFile(selectedFile);
      setFileError(''); // Clear any previous error
    } catch (err) {
      if (isErrorWithCode(err)) {
        if (err.code === errorCodes.OPERATION_CANCELED) return;
      }
      Alert.alert('Error', String(err.message));
    }
  };

  return (
    <Gradient>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.mainview}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            multiline
            maxLength={50}
            numberOfLines={2}
            contentStyle={{ minHeight: 120, textAlignVertical: 'top' }}
            mode="outlined"
            outlineColor="grey"
            activeOutlineColor="black"
            style={styles.inputfield}
            left={<TextInput.Icon icon="information" />}
            placeholder="Please enter the title"
          />
          
          <TextInput
            value={subtitle}
            onChangeText={setSubtitle}
            multiline
            maxLength={50}
            numberOfLines={2}
            contentStyle={{ minHeight: 120, textAlignVertical: 'top' }}
            mode="outlined"
            outlineColor="grey"
            activeOutlineColor="black"
            style={styles.inputfield}
            left={<TextInput.Icon icon="subtitles" />}
            placeholder="Please enter the Sub title"
          />

          <TouchableOpacity onPress={selectdoc}>
            <View style={[
              styles.doc_picker_view, 
              fileError ? styles.doc_picker_view_error : null
            ]}>
              {file ? (
                <View style={styles.fileInfo}>
                  <Text style={styles.fileName}>📄 {file.name}</Text>
                  <Text style={styles.fileSize}>
                    {Math.round(file.size / 1024)} KB
                  </Text>
                </View>
              ) : (
                <Text style={styles.uploadfiletxt}>+ Upload file</Text>
              )}
            </View>
          </TouchableOpacity>
          
          {fileError ? <Text style={styles.errorText}>{fileError}</Text> : null}

          {isUploading ? (
            <View style={styles.uploadingContainer}>
              <ActivityIndicator size="large" color="#004A6D" />
              <Text style={styles.uploadingText}>Uploading...</Text>
            </View>
          ) : (
            <FAB
              label="Upload"
              onPress={uploadDoc}
              color="white"
              icon="check"
              style={styles.fab}
              disabled={isUploading}
            />
          )}
        </View>
      </TouchableWithoutFeedback>
    </Gradient>
  );
};

const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    padding: 10,
    gap: 20,
  },
  fab: {
    position: 'absolute',
    marginRight: 10,
    bottom: 50,
    right: 0,
    backgroundColor: '#004A6D',
  },
  inputfield: {
    height: 60,
    borderRadius: 7,
    backgroundColor: 'white',
  },
  doc_picker_view: {
    borderColor: 'grey',
    borderStyle: 'dashed',
    borderWidth: 2,
    height: 200,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  doc_picker_view_error: {
    borderColor: 'red',
  },
  uploadfiletxt: {
    color: 'grey',
    fontSize: 20,
  },
  fileInfo: {
    alignItems: 'center',
  },
  fileName: {
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold',
  },
  fileSize: {
    color: 'gray',
    marginTop: 5,
  },
  errorText: {
    color: 'red',
    marginTop: -15,
    marginBottom: 10,
  },
  uploadingContainer: {
    position: 'absolute',
    bottom: 50,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  uploadingText: {
    marginTop: 8,
    color: '#004A6D',
  },
});

export default AddDocument;