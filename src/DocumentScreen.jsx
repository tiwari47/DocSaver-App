import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from 'react-native';
import React from 'react';
import Pdf from 'react-native-pdf';
const DocumentScreen = ({ route}) => {
  const { url, type ,fileName} = route.params;

  return (
    <View style={{ flex: 1 }}>
      {type == 'pdf' ? (
        <Pdf
          source={{ uri: url, cache: true }}
          style={styles.pdf}
          onLoadComplete={(numberOfPages, filePath) => {
            <Text>
              PDF loaded: ${numberOfPages} pages from ${filePath}
            </Text>;
          }}
          showsVerticalScrollIndicator={true}
          onError={error => {
            ToastAndroid.show(error, ToastAndroid.SHORT);
          }}
          enableDoubleTapZoom={true} // new prop: double tap zoom enable
          trustAllCerts={false}
        />
      ) : (
        <Image
          style={styles.image}
          resizeMode="contain"
          source={{ uri: url }}
        />
      )}
    </View>
  );
};

export default DocumentScreen;

const styles = StyleSheet.create({
  image: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});

