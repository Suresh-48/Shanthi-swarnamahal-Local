import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableHighlight, TouchableOpacity,PermissionsAndroid } from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Api from '../../Api';

function Verification() {
  const [username, setUsername] = useState('');
  const [base64String, setBase64String] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const captureImageButtonHandler = async () => {
 
    const grantedcamera = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    const grantedstorage = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (
      grantedcamera === PermissionsAndroid.RESULTS.GRANTED &&
      grantedstorage === PermissionsAndroid.RESULTS.GRANTED
    ) {
      let options = {
        storageOptions: {
          path: 'images',
        },
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.8,
        includeBase64: true,
      };
      launchCamera(options, response => {
        if (response.didCancel) {
          null;
        } else {
          const source = response.assets[0].base64;
          const imagePreview = {
            uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
          };
          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
        }
      });
    } else {
      console.log('Camera permission denied');
    }
};

  const verification = () => {
    if (imageUrl === '' || imageUrl === undefined || imageUrl === null) {
      alert("Please Capture the Image");
    } else {
     
      const init = {
        headers: {
          'Accept': 'application/json',
          "X-Amz-Target": "RekognitionService.SearchFacesByImage",
          "Content-Type": "application/x-amz-json-1.1"
        },
        body: JSON.stringify({
          Image: username,
          name: username
        })
      };

      Api.post('api/v1/attendance/search/face', {
        image: imageUrl,
        imageType: imageType,
        name: username,
      }).then(response => {
        console.log('response.....');
      });
    }
  };

  return (
    <View style={styles.MainContainer}>
      <ScrollView>
        <Text style={{ fontSize: 20, color: "#000", textAlign: 'center', marginBottom: 15, marginTop: 10 }}>Verify Face</Text>

        {imageUrl !== "" && (
         <View style={styles.imageholder}>
          
         <TouchableOpacity>
                       <Image
                         source={imagePreview}
                         style={styles.uploadImageStyle}
                       />
                     </TouchableOpacity>
       </View>
        )}

        <TouchableHighlight style={[styles.buttonContainer, styles.captureButton]} onPress={captureImageButtonHandler}>
          <Text style={styles.buttonText}>Capture Image</Text>
        </TouchableHighlight>

        <TouchableHighlight style={[styles.buttonContainer, styles.verifyButton]} onPress={verification}>
          <Text style={styles.buttonText}>Verify</Text>
        </TouchableHighlight>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: "80%",
    borderRadius: 30,
    marginTop: 20,
    marginLeft: 5,
  },
  captureButton: {
    backgroundColor: "#337ab7",
    width: 350,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  verifyButton: {
    backgroundColor: "#C0C0C0",
    width: 350,
    marginTop: 5,
  },
  imageholder: {
    borderColor: 'grey',
    backgroundColor: '#eee',
    width: '50%',
    height: 150,
    marginTop: 10,
    marginLeft: 90,
    flexDirection: 'row',
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  uploadImageStyle: {
    width: 200,
    height: 180,
    borderRadius: 10,
    marginTop: 5,
  },
});

export default Verification;
