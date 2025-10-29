import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  Keyboard,
  Alert,
  FlatList,
  ToastAndroid,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import Gradient from './component/Gradient';

import { Ionicons } from '@react-native-vector-icons/ionicons';
import { ActivityIndicator, FAB } from 'react-native-paper';

import {
  deleteUserdetail,
  deleteUserfile,
  getUserData,
} from './database/storage';

import firestore from '@react-native-firebase/firestore';

import Share from 'react-native-share';
import { getAuth } from '@react-native-firebase/auth';

const MainScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [Searchdoc, setSearchdoc] = useState('');
  const [datafiltered, setdatafiltered] = useState([]);

  async function getdata() {
    try {
      const temp_data = await getUserData();

      setData(temp_data);
      setdatafiltered(temp_data);
    } catch (err) {
      throw new Error(err);
    }
  }
  const setvalues = text => {
    if (text == '' || text.trim() == '') {
      console.log(text);
      setdatafiltered(data);
    } else {
      const filteration = data.filter(doc =>
        doc.title.toLowerCase().includes(Searchdoc.toLowerCase()),
      );
      setdatafiltered(filteration);
    }
  };
  useEffect(() => {
    const auth = getAuth();
    const uid = auth.currentUser.uid;

    const currentlistner = firestore()
      .collection('usersDetail')
      .doc(uid)
      .collection('userInfo')
      .onSnapshot(async () => {
        try {
          await getdata();
        } catch (err) {
          ToastAndroid.show(err.message, ToastAndroid.SHORT);
          console.log(err.message)
        } finally {
          setLoading(false);
        }
      });

    return () => currentlistner();
  }, []);

  console.log('hey vikash app run kr rha hai sab kuch sahi hai ');

  const shareDocument = async uri => {
    const options = {
      title: 'Share via',
      message: 'Check this out 👇',
      url: uri, // 👈 yaha pdf/image/file ka URL bhi de sakta hai
    };

    try {
      const res = await Share.open(options);
      console.log('Share response:', res);
    } catch (err) {
      if (err?.message !== 'User did not share') {
        console.log('Error =>', err);
      }
    }
  };
  const onEmptyList = () => {
    return (
      <View style={styles.styleEmptyList}>
        <Image
          style={styles.icon_no_file}
          source={require('./assets/icon_no_file.png')}
        />
        <Text style={styles.txt_icon_no_file}>No Document Found</Text>
      </View>
    );
  };
  const renderItem = ({ item }) => (
    <View style={styles.renderItem}>
      <View style={styles.imgview}>
        {item.documentType == 'pdf' ? (
          <Image
            style={styles.img_pdf}
            source={require('./assets/icon_pdf_type.png')}
          />
        ) : (
          <Image
            style={styles.img_img}
            source={require('./assets/icon_image_type.png')}
          />
        )}
      </View>
      <View style={{ width: 270 }}>
        <Text style={styles.titletxt}>{item.title}</Text>
        <Text>{item.subtitle}</Text>

        <Text style={styles.datetxt}>
          DateAdded : <Text>{item.addeddate}</Text>
        </Text>
        <View style={styles.actionsButton}>
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Delete',

                'Are you sure  you want to delete ',
                [
                  {
                    text: 'Yes',
                    onPress: async () => {
                      try {
                        await deleteUserdetail(item.id);
                        await deleteUserfile(item.docURL);
                        ToastAndroid.show(
                          'Document Deleted',
                          ToastAndroid.SHORT,
                        );
                      } catch (err) {
                        Alert.alert('Error Occured', err.message);
                      }
                    },
                  },
                  { text: 'Cancel', style: 'cancel' },
                ],
                { cancelable: true },
              );
            }}
          >
            <Ionicons name="trash-outline" size={28} color="red" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('DocumentScreen', {
                url: item.docURL,
                type: item.documentType,
                fileName: item.fileName,
              })
            }
          >
            <Ionicons name="eye-outline" size={28} color="green" />.
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              console.log('share function call ho rha hai ');
              shareDocument(item.docURL);
            }}
          >
            <Ionicons name="share-outline" size={28} color="#004A6D" />.
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <Gradient>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            <View style={styles.header}>
              <View style={styles.img_and_icon}>
                <Image
                  style={styles.img}
                  source={require('../src/assets/icon_text.png')}
                />
                <TouchableOpacity
                  onPress={() => navigation.navigate('Settings')}
                >
                  <Ionicons name="settings" size={30} color="#ffffffff" />
                </TouchableOpacity>
              </View>
              <View style={styles.search_feild_view}>
                <View style={styles.searchicon_input_view}>
                  <Ionicons name="search-outline" size={30} color="#6a6565ff" />
                  <TextInput
                    placeholder="Search"
                    value={Searchdoc}
                    onChangeText={text => {
                      setSearchdoc(text);
                      setvalues(text);
                    }}
                  />
                </View>

                <TouchableOpacity>
                  <Text style={styles.txtGo}>Go</Text>
                </TouchableOpacity>
              </View>
            </View>
            {loading ? (
              <ActivityIndicator size="large" color="#004A6D" />
            ) : (
              <FlatList
                data={datafiltered}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={onEmptyList}
              />
            )}

            <FAB
              label="Add Doc"
              color="white"
              icon="plus"
              style={styles.fab}
              onPress={() => navigation.navigate('AddDocument')}
            />
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </Gradient>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 150,

    backgroundColor: '#004A6D',
  },
  img: {
    height: 40,
    width: 170,
  },
  img_and_icon: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  search_feild_view: {
    backgroundColor: '#fff',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,

    margin: 10,
    borderRadius: 10,
  },
  searchicon_input_view: {
    flexDirection: 'row',
    gap: 10,
  },

  txtGo: {
    fontWeight: 'bold',
    fontSize: 25,
  },
  addfiletxt: {
    fontWeight: '500',
    fontSize: 20,
  },

  doc_body: {
    height: 300,
    flex: 1,
    padding: 20,
  },
  img_pdf: {
    height: 50,
    width: 50,
  },
  img_img: {
    height: 50,
    width: 50,
  },
  renderItem: {
    elevation: 1.5,
    borderRadius: 2,

    margin: 5,

    padding: 10,
    flexDirection: 'row',
  },
  view_delete: {
    flex: 1,
    flexDirection: 'row',

    alignItems: 'center',
    gap: 10,
    paddingRight: 10,
  },

  datetxt: {
    paddingTop: 5,
    color: '#004A6D',
    fontWeight: '500',
    fontSize: 17,
  },
  titletxt: {
    fontSize: 19,
    fontWeight: '700',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    bottom: 0,
    right: 0,
    backgroundColor: '#004A6D',
  },

  imgview: {
    justifyContent: 'center',
  },
  icon_no_file: {
    width: '120',
    height: '100',
  },
  txt_icon_no_file: {
    fontWeight: 'bold',
    fontSize: 18,
    padding: 16,
  },
  styleEmptyList: {
    flex: 1,
    alignItems: 'center',
    paddingTop: '50%',
  },
  actionsButton: {
    paddingTop: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 60,
  },
});
export default MainScreen;
